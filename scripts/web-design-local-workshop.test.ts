import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rename,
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
  cssSection,
  defenseSection,
  designSection,
  domAsyncSection,
  htmlSection,
  internetSection,
  javascriptSection,
  jsonMigrationSection,
} from "../packages/db/prisma/learning-content/web-design-and-security/draft";
import { localDirectoryLab } from "../packages/db/prisma/learning-content/web-design-and-security/internet-lab";
import { internetReview } from "../packages/db/prisma/learning-content/web-design-and-security/internet-review";
import { designReview } from "../packages/db/prisma/learning-content/web-design-and-security/design-review";
import { htmlReview } from "../packages/db/prisma/learning-content/web-design-and-security/html-review";
import { cssReview } from "../packages/db/prisma/learning-content/web-design-and-security/css-review";
import { javascriptReview } from "../packages/db/prisma/learning-content/web-design-and-security/js-review";
import { domAsyncReview } from "../packages/db/prisma/learning-content/web-design-and-security/dom-review";
import { catalogMigrationReview } from "../packages/db/prisma/learning-content/web-design-and-security/catalog-review";
import { defenseReview } from "../packages/db/prisma/learning-content/web-design-and-security/defense-review";
import {
  asyncFiles,
  asyncWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/dom-async";
import {
  xmlFiles,
  xmlWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/dom-xml";
import {
  browserFiles,
  jsBrowserWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/js-browser";
import { designWorkshop } from "../packages/db/prisma/learning-content/web-design-and-security/design-workshop";
import { htmlWorkshop } from "../packages/db/prisma/learning-content/web-design-and-security/html-workshop";
import {
  cssStarter,
  cssWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/css-workshop";

const folder = new URL(
  "../apps/web/public/course-materials/practice/web-design-and-security/",
  import.meta.url,
);

for (const [name, build] of [
  ["Internet", internetReview],
  ["design and release", designReview],
  ["Semantic HTML", htmlReview],
  ["CSS and responsive layout", cssReview],
  ["JavaScript and browser behavior", javascriptReview],
  ["DOM and asynchronous requests", domAsyncReview],
  ["JSON contracts and legacy migration", catalogMigrationReview],
  ["defensive verification and recovery", defenseReview],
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
  assert.equal(htmlSection.lessons.length, 10);
  assert.equal(htmlSection.lessons.at(-1)?.key, htmlWorkshop.key);
  assert.equal(cssSection.lessons.length, 10);
  assert.equal(cssSection.lessons.at(-1)?.key, cssWorkshop.key);
  assert.equal(javascriptSection.lessons.length, 10);
  assert.equal(javascriptSection.lessons.at(-1)?.key, jsBrowserWorkshop.key);
  assert.equal(domAsyncSection.lessons.length, 7);
  assert.equal(domAsyncSection.lessons.at(-1)?.key, xmlWorkshop.key);
  for (const lesson of [
    ...internetSection.lessons,
    ...designSection.lessons,
    ...htmlSection.lessons,
    ...cssSection.lessons,
    ...javascriptSection.lessons,
    ...domAsyncSection.lessons,
    ...jsonMigrationSection.lessons,
    ...defenseSection.lessons,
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
    htmlSection.practice.content,
    htmlSection.practice.contentVi,
    cssSection.practice.content,
    cssSection.practice.contentVi,
    javascriptSection.practice.content,
    javascriptSection.practice.contentVi,
    domAsyncSection.practice.content,
    domAsyncSection.practice.contentVi,
    jsonMigrationSection.practice.content,
    jsonMigrationSection.practice.contentVi,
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

test("Semantic HTML workshop links the appropriate localized source and plain-text diagram", async () => {
  for (const [suffix, content] of [
    ["", htmlWorkshop.content],
    ["-vi", htmlWorkshop.contentVi],
  ] as const) {
    const paths = [
      ...content.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((row) => row[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [`semantic-directory${suffix}.html.txt`, "semantic-route.svg.txt"],
    );
    for (const path of paths) {
      assert.ok(isLessonPracticeFile(path));
      assert.ok(
        (await readFile(new URL(path.split("/").at(-1)!, folder))).length > 0,
      );
    }
    assert.match(content, /python -m http.server 8765 --bind 127\.0\.0\.1/);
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

test("async workshops link the localized page and the correct original fixtures", async () => {
  for (const [locale, body, attachments] of [
    ["en", asyncWorkshop.content, []],
    ["vi", asyncWorkshop.contentVi, []],
    ["en", xmlWorkshop.content, xmlFiles],
    ["vi", xmlWorkshop.contentVi, xmlFiles],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((match) => match[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [...asyncFiles(locale), ...attachments],
    );
    for (const path of paths) {
      assert.ok(isLessonPracticeFile(path));
      assert.ok(
        (await readFile(new URL(path.split("/").at(-1)!, folder))).length > 0,
      );
    }
  }
});

test(
  "real async workshop distinguishes pending, empty, unavailable, malformed and recovered JSON and XML",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const { chromium } = createRequire(import.meta.url)(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    try {
      for (const locale of ["en", "vi"] as const) {
        const dir = await mkdtemp(join(tmpdir(), "learn-web-async-"));
        let server: Awaited<ReturnType<typeof localServer>> | undefined;
        const page = await browser.newPage({
          viewport: { width: locale === "vi" ? 320 : 960, height: 800 },
        });
        const expected =
          locale === "vi"
            ? [
                "Đang tải thông báo.",
                "Đã tải thông báo.",
                "Không có thông báo nào.",
                "Không tải được thông báo. Hãy thử lại.",
              ]
            : [
                "Loading notices.",
                "Notices loaded.",
                "There are no notices.",
                "Notices could not be loaded. Try again.",
              ];
        try {
          const [htmlName, cssName, moduleName, dataName, emptyName] =
            asyncFiles(locale);
          for (const [source, local] of [
            [htmlName, "notices.html"],
            [cssName, "directory.css"],
            [moduleName, "directory-notices.mjs"],
            [dataName, dataName],
            [xmlFiles[0], "directory-notices.xml"],
          ] as const)
            await copyFile(
              fileURLToPath(new URL(source, folder)),
              join(dir, local),
            );
          const dataPath = join(dir, dataName);
          const original = await readFile(dataPath, "utf8");
          const empty = await readFile(new URL(emptyName, folder), "utf8");
          const xmlPath = join(dir, "directory-notices.xml");
          const xml = await readFile(xmlPath, "utf8");
          const emptyXml = await readFile(new URL(xmlFiles[1], folder), "utf8");
          server = await localServer(dir);
          const dataUrl = server.base + "/" + dataName;
          const xmlUrl = server.base + "/directory-notices.xml";
          let requests = 0;
          let release!: () => void;
          const hold = new Promise<void>((resolve) => {
            release = resolve;
          });
          await page.route(
            dataUrl,
            async (route: { continue(): Promise<void> }) => {
              requests++;
              if (requests === 1) await hold;
              await route.continue();
            },
          );
          const url = server.base + "/notices.html";
          await page.goto(url);
          const button = page.getByRole("button");
          const format = page.getByRole("combobox");
          const status = page.getByRole("status");
          const items = page.getByRole("listitem");
          const withStatus = (text: string) =>
            page.getByRole("status").filter({ hasText: text }).waitFor();
          const load = async (
            code: number,
            message: string,
            count: number,
            file = dataUrl,
          ) => {
            const response = page.waitForResponse(
              (result: { url(): string }) => result.url() === file,
            );
            await button.press("Enter");
            assert.equal((await response).status(), code);
            await withStatus(message);
            assert.equal(await items.count(), count);
            assert.equal(await button.getAttribute("aria-disabled"), null);
            assert.equal(await format.isEnabled(), true);
          };
          await button.waitFor();
          try {
            await button.press("Enter");
            await withStatus(expected[0]!);
            assert.equal(await button.getAttribute("aria-disabled"), "true");
            assert.equal(await format.isEnabled(), false);
            assert.equal(
              await button.evaluate(
                (element: Element) => document.activeElement === element,
              ),
              true,
            );
            await button.press("Enter");
            assert.equal(requests, 1);
          } finally {
            release();
          }
          await withStatus(expected[1]!);
          assert.equal(await items.count(), 2);
          assert.equal(requests, 1);
          const initialRows = await items.allTextContents();
          await format.selectOption("xml");
          assert.equal(await items.count(), 0);
          assert.equal(await status.textContent(), "");
          await load(200, expected[1]!, 2, xmlUrl);
          assert.deepEqual(await items.allTextContents(), initialRows);
          await writeFile(xmlPath, emptyXml);
          await load(200, expected[2]!, 0, xmlUrl);
          await writeFile(xmlPath, xml.replace("</notices>", ""));
          await load(200, expected[3]!, 0, xmlUrl);
          await writeFile(xmlPath, xml.replace('room="A1"', ""));
          await load(200, expected[3]!, 0, xmlUrl);
          await writeFile(xmlPath, "<inventory/>");
          await load(200, expected[3]!, 0, xmlUrl);
          await rename(xmlPath, join(dir, "offline.xml"));
          await load(404, expected[3]!, 0, xmlUrl);
          await format.selectOption("json");
          await load(200, expected[1]!, 2);
          await writeFile(dataPath, empty);
          await load(200, expected[2]!, 0);
          await writeFile(dataPath, "[");
          await load(200, expected[3]!, 0);
          await writeFile(dataPath, JSON.stringify({ rows: [] }));
          await load(200, expected[3]!, 0);
          await writeFile(
            dataPath,
            JSON.stringify([{ label: { en: "Library" }, room: "A1" }]),
          );
          await load(200, expected[3]!, 0);
          await rename(dataPath, join(dir, "offline.json"));
          await load(404, expected[3]!, 0);

          const changed = JSON.parse(original);
          changed.push({
            label: {
              en: "Printing: ask for A4 paper",
              vi: "Dịch vụ in: hỏi giấy A4",
            },
            room: "B2",
          });
          await writeFile(dataPath, JSON.stringify(changed));
          await load(200, expected[1]!, 3);
          assert.equal(
            await items.last().textContent(),
            changed[2].label[locale] + " (B2)",
          );
          const changedRows = await items.allTextContents();
          await writeFile(
            xmlPath,
            xml.replace(
              "</notices>",
              `<notice room="B2"><en>${changed[2].label.en}</en><vi>${changed[2].label.vi}</vi></notice></notices>`,
            ),
          );
          await format.selectOption("xml");
          await load(200, expected[1]!, 3, xmlUrl);
          assert.deepEqual(await items.allTextContents(), changedRows);
          assert.equal(await status.textContent(), expected[1]);
          assert.ok(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= window.innerWidth,
            ),
          );
          assert.equal(page.url(), url);
          const noScript = await browser.newPage({ javaScriptEnabled: false });
          try {
            await noScript.goto(url);
            assert.equal(await noScript.getByRole("button").count(), 0);
            assert.equal(await noScript.getByRole("combobox").count(), 0);
            assert.match(
              await noScript.locator("main").textContent(),
              /A1.*A2/s,
            );
          } finally {
            await noScript.close();
          }
        } finally {
          await page.close();
          await server?.stop();
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);

test("browser JavaScript workshop provides every dependency as a localized or shared download", async () => {
  for (const [language, body] of [
    ["en", jsBrowserWorkshop.content],
    ["vi", jsBrowserWorkshop.contentVi],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((match) => match[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [...browserFiles(language)],
    );
    for (const path of paths) {
      assert.ok(isLessonPracticeFile(path));
      assert.ok(
        (await readFile(new URL(path.split("/").at(-1)!, folder))).length > 0,
      );
    }
    assert.match(body, /python -m http.server 8765 --bind 127\.0\.0\.1/);
  }
});

test(
  "JavaScript browser workshop exercises the initial and changed timetable and two HTML fallback paths",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const { chromium } = createRequire(import.meta.url)(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    try {
      for (const locale of ["en", "vi"] as const) {
        const vi = locale === "vi";
        const dir = await mkdtemp(join(tmpdir(), "learn-web-js-browser-"));
        const viewport = { width: vi ? 320 : 960, height: 800 };
        const page = await browser.newPage({ viewport });
        let server: Awaited<ReturnType<typeof localServer>> | undefined;
        try {
          const sources = browserFiles(locale);
          const targetNames = [
            "directory.html",
            "directory.css",
            "directory-hours.mjs",
            "directory-behavior.mjs",
          ];
          for (const [i, name] of targetNames.entries())
            await copyFile(
              fileURLToPath(new URL(sources[i]!, folder)),
              join(dir, name),
            );
          server = await localServer(dir);
          const base = server.base + "/directory.html";
          const hours = join(dir, targetNames[2]!);
          const request = page.waitForResponse(
            (response: { url(): string }) =>
              response.url() === server!.base + "/directory-hours.mjs",
          );
          assert.equal((await page.goto(base)).status(), 200);
          const originalImport = await request;
          assert.equal(originalImport.status(), 200);
          assert.match(originalImport.headers()["content-type"], /javascript/);
          const select = page.getByRole("combobox", {
            name: vi ? "Dịch vụ" : "Service",
          });
          const field = page.getByRole("spinbutton", {
            name: vi ? "Giờ nguyên (0 đến 23)" : "Whole hour (0 to 23)",
          });
          const status = page.getByRole("status");
          const open = vi
            ? "Dịch vụ mở cửa vào giờ đã chọn."
            : "Open at the selected hour.";
          const closed = vi
            ? "Dịch vụ đóng cửa vào giờ đã chọn."
            : "Closed at the selected hour.";
          const submit = async (hour: string, expected: string) => {
            await field.fill(hour);
            assert.equal(await status.textContent(), "");
            await field.press("Enter");
            assert.equal(await status.textContent(), expected);
            assert.equal(page.url(), base);
            assert.equal(
              await field.evaluate(
                (element: Element) => document.activeElement === element,
              ),
              true,
            );
          };
          await page.keyboard.press("Tab");
          await page.keyboard.press("Enter");
          await page.waitForURL(base + "#main");
          await page.keyboard.press("Tab");
          assert.equal(
            await select.evaluate(
              (element: Element) =>
                document.activeElement === element &&
                getComputedStyle(element).outlineWidth === "3px",
            ),
            true,
          );
          await page.goto(base);
          await submit("8", open);
          await submit("17", closed);
          await select.selectOption("help-desk");
          assert.equal(await status.textContent(), "");
          await submit("8", closed);
          await submit("9", open);
          for (const invalid of ["", "8.5", "24"]) {
            await field.fill(invalid);
            await field.press("Enter");
            assert.equal(
              await field.evaluate(
                (element: HTMLInputElement) => element.validity.valid,
              ),
              false,
            );
            assert.equal(await status.textContent(), "");
            assert.equal(page.url(), base);
          }

          const plain = await browser.newPage({
            javaScriptEnabled: false,
            viewport,
          });
          try {
            await plain.goto(base);
            assert.equal(await plain.getByRole("rowheader").count(), 2);
            const field = plain.getByRole("spinbutton");
            await field.fill("8");
            await field.press("Enter");
            await plain.waitForURL(base + "?service=library&visit-hour=8");
            assert.equal(
              (await plain.getByRole("status").textContent())?.trim(),
              "",
            );
          } finally {
            await plain.close();
          }

          await page.route(
            "**/directory-hours.mjs",
            (route: { continue(): Promise<void> }) => route.continue(),
          );
          await rename(hours, join(dir, "offline.mjs"));
          const missing = page.waitForResponse(
            (response: { url(): string }) =>
              response.url() === server!.base + "/directory-hours.mjs",
          );
          await page.goto(base);
          assert.equal((await missing).status(), 404);
          await field.fill("8");
          await field.press("Enter");
          await page.waitForURL(base + "?service=library&visit-hour=8");
          assert.equal(await page.getByRole("rowheader").count(), 2);
          assert.equal((await status.textContent())?.trim(), "");
          await rename(join(dir, "offline.mjs"), hours);

          const main = join(dir, targetNames[0]!);
          const html = await readFile(main, "utf8");
          const data = await readFile(hours, "utf8");
          const printing = vi ? "Dịch vụ in" : "Printing";
          await writeFile(
            main,
            html
              .replace(
                "</select>",
                `<option value="printing">${printing}</option></select>`,
              )
              .replace(
                "</tbody>",
                `<tr><th scope="row">${printing}</th><td>B2</td><td>10:00–15:00</td></tr></tbody>`,
              ),
          );
          await writeFile(
            hours,
            data.replace(
              "]);",
              '  Object.freeze({ id: "printing", opens: 10, closes: 15 }),\n]);',
            ),
          );
          await page.goto(base);
          assert.equal(
            await page.getByRole("rowheader", { name: printing }).count(),
            1,
          );
          await select.selectOption("printing");
          await submit("10", open);
          await submit("15", closed);
          assert.equal(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= window.innerWidth,
            ),
            true,
          );
        } finally {
          await page.close();
          await server?.stop();
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);

test("CSS workshop attaches the localized starter, diagram and stylesheet in both languages", async () => {
  for (const [locale, body] of [
    ["en", cssWorkshop.content],
    ["vi", cssWorkshop.contentVi],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((row) => row[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [...cssStarter(locale)],
    );
    for (const path of paths) {
      assert.ok(isLessonPracticeFile(path), path);
      assert.ok(
        (await readFile(new URL(path.split("/").at(-1)!, folder))).length > 0,
      );
    }
    assert.match(body, /<link rel="stylesheet" href="directory\.css">/);
    assert.match(body, /python -m http.server 8765 --bind 127\.0\.0\.1/);
  }
});

function contrastRatio(left: string, right: string) {
  const luminance = (color: string) => {
    const channels = color.match(/\d+/g)?.map(Number);
    assert.equal(channels?.length, 3, color);
    return channels!.reduce((total, value, i) => {
      const level = value / 255;
      const linear =
        level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
      return total + linear * [0.2126, 0.7152, 0.0722][i]!;
    }, 0);
  };
  const a = luminance(left);
  const b = luminance(right);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test(
  "responsive workshop tests both layouts, changed CSS and keyboard behavior in Chrome",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const { chromium } = createRequire(import.meta.url)(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    try {
      for (const locale of ["en", "vi"] as const) {
        const dir = await mkdtemp(join(tmpdir(), "learn-web-css-"));
        const page = await browser.newPage({
          viewport: { width: 320, height: 800 },
        });
        let server: Awaited<ReturnType<typeof localServer>> | undefined;
        try {
          const [htmlSource, svgSource, cssSource] = cssStarter(locale);
          const html = (
            await readFile(new URL(htmlSource, folder), "utf8")
          ).replace(
            "</head>",
            '<link rel="stylesheet" href="directory.css"></head>',
          );
          const css = await readFile(new URL(cssSource, folder), "utf8");
          const stylesheet = join(dir, "directory.css");
          const directory = join(dir, "directory.html");
          await writeFile(directory, html);
          await writeFile(stylesheet, css);
          await copyFile(
            fileURLToPath(new URL(svgSource, folder)),
            join(dir, "route.svg"),
          );
          server = await localServer(dir);
          const url = server.base + "/directory.html";
          await page.route(
            "**/directory.css",
            (route: { continue(): Promise<void> }) => route.continue(),
          );
          const response = page.waitForResponse(
            (r: { url(): string }) =>
              r.url() === server!.base + "/directory.css",
          );
          assert.equal((await page.goto(url)).status(), 200);
          const cssResponse = await response;
          assert.equal(cssResponse.status(), 200);
          assert.match(cssResponse.headers()["content-type"], /^text\/css/);
          const colors = await page.evaluate(() => {
            const button = getComputedStyle(document.querySelector("button")!);
            const link = getComputedStyle(document.querySelector("nav a")!);
            return {
              button: button.color,
              buttonSurface: button.backgroundColor,
              link: link.color,
              canvas: getComputedStyle(document.body).backgroundColor,
            };
          });
          assert.ok(contrastRatio(colors.button, colors.buttonSurface) >= 4.5);
          assert.ok(contrastRatio(colors.link, colors.canvas) >= 4.5);

          const geometry = async (width: number) => {
            await page.setViewportSize({ width, height: 800 });
            return page.evaluate(() => {
              const main = document.querySelector("main")!;
              const [first, second] = main.querySelectorAll("section");
              const firstBox = first!.getBoundingClientRect();
              const secondBox = second!.getBoundingClientRect();
              const image = main.querySelector("img")!;
              const figure = main.querySelector("figure")!;
              const style = getComputedStyle(main);
              return {
                display: style.display,
                tracks: style.gridTemplateColumns.split(" ").map(parseFloat),
                overflows: [
                  document.documentElement,
                  main,
                  first!,
                  second!,
                ].some((element) => element.scrollWidth > element.clientWidth),
                row: Math.abs(firstBox.top - secondBox.top) < 1,
                stack: firstBox.bottom <= secondBox.top,
                imageFits:
                  image.naturalWidth > 0 &&
                  image.getBoundingClientRect().width <= figure.clientWidth,
              };
            });
          };
          for (const [width, tracks] of [
            [320, 1],
            [767, 1],
            [768, 2],
            [1280, 2],
          ] as const) {
            const layout = await geometry(width);
            assert.equal(layout.display, "grid");
            assert.equal(layout.tracks.length, tracks, `${locale}: ${width}px`);
            assert.ok(!layout.overflows && layout.imageFits);
            assert.equal(layout.row, tracks === 2);
            assert.equal(layout.stack, tracks === 1);
            if (tracks === 2)
              assert.ok(
                Math.abs(layout.tracks[0]! / layout.tracks[1]! - 1.5) < 0.01,
              );
          }
          await geometry(320);
          await page.keyboard.press("Tab");
          assert.equal(
            await page.locator("a:focus").getAttribute("href"),
            "#main",
          );
          assert.equal(
            await page
              .locator("a:focus")
              .evaluate((node: Element) => getComputedStyle(node).outlineWidth),
            "3px",
          );
          await page.keyboard.press("Enter");
          await page.waitForURL(url + "#main");
          await page.keyboard.press("Tab");
          assert.equal(
            await page.locator("input:focus").getAttribute("id"),
            "visit-hour",
          );
          await page.keyboard.type("12");
          await page.keyboard.press("Enter");
          await page.waitForURL(url + "?visit-hour=12");
          const button = page.getByRole("button");
          await page.emulateMedia({ reducedMotion: "no-preference" });
          assert.equal(
            await button.evaluate(
              (node: Element) => getComputedStyle(node).transitionDuration,
            ),
            "0.12s",
          );
          await page.emulateMedia({ reducedMotion: "reduce" });
          assert.equal(
            await button.evaluate(
              (node: Element) => getComputedStyle(node).transitionDuration,
            ),
            "0s",
          );

          const linkLabel =
            locale === "vi"
              ? "Xem hướng dẫn dự kiến trước khi đến"
              : "Review planning instructions before visiting";
          await writeFile(
            directory,
            html.replace(
              "</ul>",
              `<li><a href="#planning">${linkLabel}</a></li></ul>`,
            ),
          );
          await writeFile(
            stylesheet,
            css
              .replace("(min-width: 48rem)", "(min-width: 56rem)")
              .replace(
                "minmax(0, 3fr) minmax(0, 2fr)",
                "repeat(2, minmax(0, 1fr))",
              ),
          );
          await page.goto(url);
          assert.equal((await geometry(895)).tracks.length, 1);
          const amended = await geometry(896);
          assert.equal(amended.tracks.length, 2);
          assert.ok(
            Math.abs(amended.tracks[0]! - amended.tracks[1]!) < 1 &&
              !amended.overflows,
          );
          await page.addStyleTag({ content: "html { font-size: 24px; }" });
          assert.equal((await geometry(320)).overflows, false);
          const link = page.getByRole("link", { name: linkLabel });
          const firstLink = page.getByRole("link").first();
          await firstLink.focus();
          for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
          assert.equal(
            await link.evaluate(
              (element: Element) => document.activeElement === element,
            ),
            true,
          );
          await page.keyboard.press("Enter");
          await page.waitForURL(url + "#planning");
          assert.ok(await page.getByRole("button").isVisible());
        } finally {
          await page.close();
          await server?.stop();
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);

test(
  "local Semantic HTML: keyboard landmarks, named controls and changed values in both languages",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const { chromium } = createRequire(import.meta.url)(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    try {
      for (const lang of ["en", "vi"] as const) {
        const vi = lang === "vi";
        const dir = await mkdtemp(join(tmpdir(), "learn-web-semantic-"));
        let server: Awaited<ReturnType<typeof localServer>> | undefined;
        const page = await browser.newPage({
          viewport: { width: vi ? 360 : 1280, height: 800 },
        });
        try {
          await page.route(
            "**/route.svg",
            (route: { continue(): Promise<void> }) => route.continue(),
          );
          const html = join(dir, "directory.html");
          const diagram = join(dir, "route.svg");
          await copyFile(
            fileURLToPath(
              new URL(`semantic-directory${vi ? "-vi" : ""}.html.txt`, folder),
            ),
            html,
          );
          await copyFile(
            fileURLToPath(new URL("semantic-route.svg.txt", folder)),
            diagram,
          );
          server = await localServer(dir);
          const url = server.base + "/directory.html";
          const source = await readFile(html, "utf8");
          assert.equal((await page.goto(url)).status(), 200);
          assert.equal(await page.locator("html").getAttribute("lang"), lang);
          await page.keyboard.press("Tab");
          assert.equal(
            await page.locator("a:focus").getAttribute("href"),
            "#main",
          );
          await page.keyboard.press("Enter");
          await page.waitForURL(url + "#main");
          assert.equal(await page.locator("main:focus").count(), 1);
          await page.keyboard.press("Tab");
          assert.equal(
            await page.locator("input:focus").getAttribute("id"),
            "visit-hour",
          );
          const table = page.getByRole("table", {
            name: vi
              ? "Giờ mở cửa các ngày trong tuần"
              : "Weekday opening hours",
          });
          assert.equal(await table.getByRole("columnheader").count(), 3);
          assert.equal(await table.getByRole("rowheader").count(), 2);
          const img = page.getByRole("img", {
            name: vi
              ? "Quầy hỗ trợ nằm về phía đông của lối vào chính"
              : "The help desk is east of the main entrance",
          });
          assert.equal(
            await img.evaluate((node: HTMLImageElement) => node.naturalWidth),
            300,
          );
          await rename(diagram, join(dir, "stored.svg"));
          await page.reload();
          assert.equal(
            await img.evaluate((node: HTMLImageElement) => node.naturalWidth),
            0,
          );
          assert.equal(await img.count(), 1);
          await rename(join(dir, "stored.svg"), diagram);
          await page.reload();
          assert.equal(
            await img.evaluate((node: HTMLImageElement) => node.naturalWidth),
            300,
          );
          assert.ok(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= window.innerWidth,
            ),
          );

          const hour = page.getByRole("spinbutton", {
            name: vi ? "Giờ đến (8 đến 17)" : "Visit hour (8 to 17)",
          });
          const submit = page.getByRole("button", {
            name: vi ? "Kiểm tra yêu cầu" : "Check request",
          });
          for (const invalid of ["", "7", "18", "8.5"]) {
            await hour.fill(invalid);
            await submit.press("Enter");
            assert.equal(
              await hour.evaluate((node: HTMLInputElement) =>
                node.checkValidity(),
              ),
              false,
            );
            assert.equal(page.url(), url + "#main");
          }
          for (const valid of ["8", "17", "12"]) {
            await hour.fill(valid);
            await submit.press("Enter");
            await page.waitForURL(url + "?visit-hour=" + valid);
          }

          const service = vi ? "Dịch vụ in" : "Printing";
          const label = vi ? "Số khách" : "Number of visitors";
          await writeFile(
            html,
            source
              .replace(
                "</tbody>",
                `<tr><th scope="row">${service}</th><td>B2</td><td>10:00–15:00</td></tr></tbody>`,
              )
              .replace(
                "</fieldset>",
                `<p><label for="visitors">${label}</label><input type="number" id="visitors" name="visitors" min="1" max="6" step="1" required></p></fieldset>`,
              ),
          );
          await page.goto(url);
          const row = table
            .getByRole("row")
            .filter({ has: page.getByRole("rowheader", { name: service }) });
          assert.deepEqual(await row.getByRole("cell").allTextContents(), [
            "B2",
            "10:00–15:00",
          ]);
          const visitors = page.getByRole("spinbutton", { name: label });
          await hour.fill("12");
          await visitors.fill("0");
          await submit.press("Enter");
          assert.equal(
            await visitors.evaluate(
              (node: HTMLInputElement) => node.validity.rangeUnderflow,
            ),
            true,
          );
          assert.equal(page.url(), url);
          await visitors.fill("2");
          await submit.press("Enter");
          await page.waitForURL(url + "?visit-hour=12&visitors=2");
          assert.equal(await table.getByRole("rowheader").count(), 3);
        } finally {
          await page.close();
          await server?.stop();
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);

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
