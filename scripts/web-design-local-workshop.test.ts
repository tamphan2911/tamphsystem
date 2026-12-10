import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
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
  htmlSection,
  internetSection,
} from "../packages/db/prisma/learning-content/web-design-and-security/draft";
import { localDirectoryLab } from "../packages/db/prisma/learning-content/web-design-and-security/internet-lab";
import { internetReview } from "../packages/db/prisma/learning-content/web-design-and-security/internet-review";
import { designReview } from "../packages/db/prisma/learning-content/web-design-and-security/design-review";
import { designWorkshop } from "../packages/db/prisma/learning-content/web-design-and-security/design-workshop";

const folder = new URL(
  "../apps/web/public/course-materials/practice/web-design-and-security/",
  import.meta.url,
);

for (const [name, build] of [
  ["Internet", internetReview],
  ["design and release", designReview],
] as const) {
  test(`the ${name} review supports ten fresh bilingual attempts`, () => {
    const { blueprint, questions } = build();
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
}

test("Internet foundations teach before examples and link localized source downloads", async () => {
  assert.equal(internetSection.lessons.length, 13);
  assert.equal(internetSection.lessons.at(-1)?.key, localDirectoryLab.key);
  assert.equal(new Set(internetSection.lessons.map((row) => row.key)).size, 13);
  assert.equal(designSection.lessons.length, 12);
  assert.equal(designSection.lessons.at(-1)?.key, designWorkshop.key);
  for (const lesson of [
    ...internetSection.lessons,
    ...designSection.lessons,
    ...htmlSection.lessons,
  ]) {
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
    designSection.practice.content,
    designSection.practice.contentVi,
  ])
    assert.equal(
      readingBlocks(body).filter((part) => part.kind === "answer").length,
      3,
    );
  for (const body of [designWorkshop.content, designWorkshop.contentVi]) {
    assert.ok(
      readingBlocks(body).some(
        ({ kind, content }) =>
          kind === "text" && content.includes("candidate-release-record.csv"),
      ),
    );
    assert.ok(
      readingBlocks(body).some(
        ({ kind, content }) =>
          kind === "answer" &&
          content.includes("08:00") &&
          content.includes("09:00"),
      ),
    );
  }
});

const playwrightPath = process.env.WEB_COURSE_PLAYWRIGHT;
const browserPath = process.env.WEB_COURSE_BROWSER;
async function localServer(dir: string) {
  const child = spawn(
    process.env.WEB_COURSE_PYTHON || "python",
    ["-u", "-m", "http.server", "0", "--bind", "127.0.0.1"],
    { cwd: dir, stdio: ["ignore", "pipe", "pipe"] },
  );
  const stop = async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const stopped = once(child, "close");
      child.kill();
      await stopped;
    }
  };
  try {
    const log = await new Promise<string>((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("Local Python server did not start")),
        5000,
      );
      child.once("close", (code) => {
        clearTimeout(timer);
        reject(new Error(`Local server exited with ${code}`));
      });
      child.once("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.stdout.once("data", (output) => {
        clearTimeout(timer);
        resolve(String(output));
      });
    });
    const port = log.match(/port (\d+)/)?.[1];
    assert.ok(port, log);
    return { base: `http://127.0.0.1:${port}`, stop };
  } catch (error) {
    await stop();
    throw error;
  }
}

test(
  "design rehearsal verifies a blocked candidate, changed data and a distinct restored baseline",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const require = createRequire(import.meta.url);
    const { chromium } = require(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    const records = (
      await readFile(new URL("candidate-release-record.csv", folder), "utf8")
    )
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((line) => line.split(","));
    assert.deepEqual(
      records.map(([route, code, evidence]) => [route, code, evidence]),
      [
        ["/index.html", "200", "main-directory-heading"],
        ["/hours.html", "200", "09:00-17:00"],
        ["/site.css", "200", "text/css"],
      ],
    );
    try {
      for (const lang of ["en", "vi"] as const) {
        const dir = await mkdtemp(join(tmpdir(), "learn-web-release-"));
        const servers: Awaited<ReturnType<typeof localServer>>[] = [];
        try {
          const [baseline, candidate, restore] = [
            "baseline",
            "candidate",
            "restore",
          ].map((name) => join(dir, name));
          for (const path of [baseline!, candidate!, restore!])
            await mkdir(path);
          const suffix = lang === "vi" ? "-vi" : "";
          for (const [asset, filename] of [
            [`local-index${suffix}.html.txt`, "index.html"],
            [`local-hours${suffix}.html.txt`, "hours.html"],
            ["local-site.css.txt", "site.css"],
          ] as const)
            await copyFile(
              fileURLToPath(new URL(asset, folder)),
              join(baseline!, filename),
            );
          for (const name of ["index.html", "site.css"])
            await copyFile(join(baseline!, name), join(candidate!, name));
          const original = await localServer(baseline!);
          servers.push(original);
          const preview = await localServer(candidate!);
          servers.push(preview);
          const page = await browser.newPage({
            viewport: { width: lang === "vi" ? 375 : 1280, height: 800 },
          });
          try {
            const exercise = async (
              base: string,
              hoursStatus: number,
              hours?: RegExp,
            ) => {
              const css = page.waitForResponse(
                (response: { url(): string }) =>
                  response.url() === base + "/site.css",
              );
              assert.equal(
                (await page.goto(base + "/index.html")).status(),
                200,
              );
              assert.equal((await css).status(), 200);
              assert.match((await css).headers()["content-type"], /^text\/css/);
              await page.keyboard.press("Tab");
              assert.equal(
                await page.locator("a:focus").getAttribute("href"),
                "hours.html",
              );
              const target = page.waitForResponse(
                (response: { url(): string }) =>
                  response.url() === base + "/hours.html",
              );
              await page.keyboard.press("Enter");
              const response = await target;
              assert.equal(response.status(), hoursStatus);
              await page.waitForURL(base + "/hours.html");
              if (hours)
                assert.match(await page.locator("main").textContent(), hours);
            };
            await exercise(original.base, 200, /08:00.*17:00/);
            await exercise(preview.base, 404);
            const hours = await readFile(join(baseline!, "hours.html"), "utf8");
            await writeFile(
              join(candidate!, "hours.html"),
              hours.replace("08:00", "09:00"),
            );
            await exercise(preview.base, 200, /09:00.*17:00/);
            for (const name of ["index.html", "hours.html", "site.css"])
              await copyFile(join(baseline!, name), join(restore!, name));
            const restored = await localServer(restore!);
            servers.push(restored);
            assert.equal(new Set(servers.map(({ base }) => base)).size, 3);
            await exercise(restored.base, 200, /08:00.*17:00/);
            assert.equal(
              await readFile(join(baseline!, "hours.html"), "utf8"),
              hours,
            );
          } finally {
            await page.close();
          }
        } finally {
          for (const server of servers) await server.stop();
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);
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
