import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { visit } from "unist-util-visit";
import {
  formatRBankDefinition,
  formatRCheck,
  formatRMarkdown,
  formatRSessionBody,
} from "../../../../../scripts/provision-r-teaching-format";
import {
  buildUelCourse,
  completedUELCourses,
} from "../../../../../packages/db/prisma/learning-content/uel";
import { appliedCompletion } from "../../../../../packages/db/prisma/learning-content/uel/r-applied/model";
import { derivatives } from "../../../../../packages/db/prisma/learning-content/uel/r-applied/derivatives";
import {
  futuresGuide,
  vn30Specifications,
} from "../../../../../packages/db/prisma/learning-content/uel/r-derivative-references";
import { learnMathRemark } from "./learnMath";
import { formatResultChoice } from "./resultChoices";

const course = "financial-software-r";
const moduleId = course + "-r-derivatives";
const parser = unified().use(remarkParse).use([learnMathRemark]);

test("formats math notation without modifying executable R, console snapshots, or dates", () => {
  const code =
    '~~~r\nS_T <- 107\ncat(max(S_T - K, 0), "\\n")\n~~~\n\n~~~console\n7 13 19\n~~~';
  const source = `Payoff is max(S_T−K,0). S_T is the expiry price. 1,96/√59 ≈ 0,255.\n\nUse \`max(S_T - K, 0)\` or see 2026-12-08; score 7/10.\n\n${code}`;
  const after = formatRMarkdown(source);
  assert(after.endsWith(code));
  assert(after.includes("`max(S_T - K, 0)`"));
  assert(after.includes("2026-12-08; score 7/10"));
  assert(after.includes(String.raw`$$\max(S_T-K,\,0)$$`));
  assert(after.includes(String.raw`$$\frac{1{,}96}{\sqrt{59}} \approx `));
  assert.equal(formatRMarkdown(after), after);
});

test("multi-result answers mirror slash and group order without changing grading", () => {
  const prompt = "What does R print for “MC price / closed form / SE”?";
  assert.equal(
    formatResultChoice("7.9221 8.1202 0.2415", prompt),
    "7.9221 / 8.1202 / 0.2415",
  );
  assert.equal(
    formatResultChoice(
      "1.6371 2.1276 2.4382",
      "Read “Training RMSE; test model / naive RMSE”",
    ),
    "1.6371; 2.1276 / 2.4382",
  );
  assert.equal(
    formatResultChoice("2026-12-07 2026-12-08", "Dates"),
    "2026-12-07 / 2026-12-08",
  );
  assert.equal(formatResultChoice("r = 5; fee = 2", prompt), "r = 5; fee = 2");
  const check = appliedCompletion(derivatives, "monte-concept");
  assert(
    check.promptVi.includes(
      "Giá Monte Carlo / giá theo công thức / sai số chuẩn",
    ),
  );
  assert(check.options.includes("7.9221 / 8.1202 / 0.2415"));
  assert.equal(check.options[check.correct], "8.1722 / 8.1202 / 0.1229");
  assert.deepEqual(formatRCheck(check), check);
  const current = {
    options: ["-2 3 4", "0 0 15"],
    correct: [1],
    accepted: ["15", "15.0"],
    rubric: [["criterion"]],
  };
  assert.deepEqual(formatRBankDefinition(current, prompt), {
    ...current,
    options: ["-2 / 3 / 4", "0 / 0 / 15"],
  });
});

test("gives derivatives lessons distinct readable prerequisites while preserving instructor text", () => {
  const saved = "## Instructor note\n\nKeep our example.";
  const en = formatRSessionBody(
    saved,
    moduleId,
    moduleId + "-futures-worked",
    0,
    true,
  )!;
  const vi = formatRSessionBody(
    saved,
    moduleId,
    moduleId + "-payoff-worked",
    1,
    true,
  )!;
  assert(en.startsWith("## Before you start"));
  assert.match(en, /multiplier converts a price-point move/);
  assert.match(en, /vn30/i);
  assert(vi.startsWith("## Kiến thức cần nắm trước"));
  assert.match(vi, /giá đáo hạn là 107.*lãi danh nghĩa là 4/);
  assert(en.endsWith(saved));
  assert(vi.endsWith(saved));
  assert.equal(
    formatRSessionBody(en, moduleId, moduleId + "-futures-worked", 0, true),
    en,
  );
});

test("upgrades published derivatives references and typesets the Monte Carlo standard error", () => {
  const oldHnx =
    "https://www.vpdt.hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html";
  const oldCme =
    "https://www.cmegroup.com/education/courses/introduction-to-futures/";
  const saved =
    `## Kiến thức cần nắm trước\n\n[HNX: mẫu hợp đồng tương lai chỉ số VN30](${oldHnx}) · ` +
    `[CME: hợp đồng tương lai là gì](${oldCme}definition-of-a-futures-contract) (tiếng Anh) · ` +
    `[CME: thanh toán hằng ngày theo giá thị trường](${oldCme}mark-to-market) (tiếng Anh)\n\n` +
    "Sai số chuẩn Monte Carlo là độ lệch chuẩn mẫu của dòng tiền chiết khấu chia √số mẫu.\n\nInstructor note.";
  const id = moduleId + "-monte-concept";
  const updated = formatRSessionBody(saved, moduleId, id, 1, true)!;
  assert(
    updated.includes(
      `[VSDC: mẫu hợp đồng tương lai chỉ số VN30](${vn30Specifications})`,
    ),
  );
  assert.equal(updated.split(futuresGuide).length, 2);
  assert(updated.includes(String.raw`$$\frac{s}{\sqrt{N}}$$`));
  assert(!updated.includes("√số mẫu"));
  assert(!updated.includes(oldHnx));
  assert(!updated.includes(oldCme));
  assert(updated.endsWith("Instructor note."));
  assert.equal(formatRSessionBody(updated, moduleId, id, 1, true), updated);
});

test("all revised canonical R formulas render in KaTeX and leave code blocks unchanged", () => {
  const entry = completedUELCourses.find(({ id }) => id === course)!;
  const entries = buildUelCourse(course, entry.materials).modules;
  let count = 0;
  for (const { id, sessions } of entries)
    for (const session of sessions) {
      for (const raw of [session.content, session.contentVi]) {
        if (!raw) continue;
        const revised = formatRMarkdown(raw);
        assert.equal(formatRMarkdown(revised), revised, session.key);
        const programs = (s: string) => {
          const blocks: string[] = [];
          visit(parser.parse(s), "code", (node) => {
            blocks.push(node.value);
          });
          return blocks;
        };
        assert.deepEqual(programs(revised), programs(raw), session.key);
        visit(parser.parse(revised), ["math", "inlineMath"], (node) => {
          if (node.type !== "math" && node.type !== "inlineMath") return;
          assert.doesNotThrow(
            () =>
              katex.renderToString(node.value, {
                throwOnError: true,
                strict: "ignore",
                output: "mathml",
              }),
            `${id}/${session.key}: ${node.value}`,
          );
          count++;
        });
      }
    }
  assert(count >= 250, `Only ${count} equations found`);
});
