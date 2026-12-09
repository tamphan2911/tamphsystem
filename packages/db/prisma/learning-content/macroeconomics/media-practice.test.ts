import assert from "node:assert/strict";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import {
  macroMediaPractice,
  macroVideoAlternative,
  macroVideoBody,
  type MacroMediaKey,
} from "./media-practice";

const checkedAnswers = {
  aSY8XPGChAU: "20",
  "F7r7l1VG-Tw": "Loan proceeds are redeposited",
  pzQnc_0eZA8: "The rise in the equilibrium rate",
  H_LHFs_Htak: "An upward shift",
};

test("each recording has independent bilingual practice and four verified transcript alternatives", () => {
  const keys = Object.keys(macroMediaPractice) as MacroMediaKey[];
  assert.equal(keys.length, 7);
  assert.deepEqual(
    keys.filter(macroVideoAlternative).sort(),
    Object.keys(checkedAnswers).sort(),
  );
  for (const key of keys) {
    for (const lang of [0, 1] as const) {
      const source = lang ? "Mục tiêu cũ" : "Original focus";
      const body = macroVideoBody(key, source, lang);
      assert.ok(body.startsWith(source + "\n\n"));
      assert.ok(body.includes(macroMediaPractice[key].worked[lang]));
      const blocks = readingBlocks(body);
      assert.deepEqual(
        blocks.map((b) => b.kind),
        ["text", "answer"],
      );
      assert.ok(
        blocks[0]!.content.includes(macroMediaPractice[key].practice[0][lang]),
      );
      assert.equal(
        blocks[1]!.content.trim(),
        macroMediaPractice[key].practice[1][lang],
      );
    }
    const alternative = macroVideoAlternative(key);
    if (!alternative) continue;
    const check = readCompletionCheck(alternative.completionCheck);
    assert.ok(check?.optionsVi && check.promptVi);
    assert.equal(new Set(check.optionsVi).size, 3);
    assert.ok(
      check.options[check.correct]?.startsWith(
        checkedAnswers[key as keyof typeof checkedAnswers],
      ),
    );
    assert.ok(
      ["www.khanacademy.org", "www.open.edu"].includes(
        new URL(alternative.transcriptUrl).hostname,
      ),
    );
  }
});

test("the new worked cases use the stated quantities, prices, and policy assumptions", () => {
  assert.ok(
    macroMediaPractice.L42W602ok04.worked[0].includes(String(110 * 2 + 9 * 50)),
  );
  assert.ok(
    macroMediaPractice.aSY8XPGChAU.practice[1][0].includes(
      String((12 - 4) / 0.4),
    ),
  );
  assert.ok(
    macroMediaPractice["F7r7l1VG-Tw"].practice[1][0].includes(
      (200 / 0.2).toLocaleString("en-US"),
    ),
  );
  assert.ok(
    macroMediaPractice.pzQnc_0eZA8.practice[1][0].includes(
      String(340 - 20 * 4.5),
    ),
  );
  assert.ok(
    macroMediaPractice.H_LHFs_Htak.practice[1][0].includes(
      String(3 - 0.5) + "%",
    ),
  );
  assert.ok(
    macroMediaPractice.q59tZKP0HME.practice[1][0].includes(
      ((220 * 3.6) / 380).toFixed(3),
    ),
  );
  assert.ok(
    macroMediaPractice.GJjfCPGt7lg.practice[1][0].includes(
      ((22 * 10) / 210).toFixed(3),
    ),
  );
});
