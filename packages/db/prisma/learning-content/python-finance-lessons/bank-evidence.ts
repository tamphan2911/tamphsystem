import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { slotKey } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  controlDiagnostics,
  functionsDiagnostics,
  numbersDiagnostics,
  setupDiagnostics,
} from "./bank-diagnostics-basics";
import {
  filesDiagnostics,
  listsDiagnostics,
  stringsDiagnostics,
  tkinterDiagnostics,
} from "./bank-diagnostics-data";
import {
  controlEvidence,
  functionsEvidence,
  numbersEvidence,
  setupEvidence,
} from "./bank-evidence-basics";
import {
  filesEvidence,
  listsEvidence,
  stringsEvidence,
  tkinterEvidence,
} from "./bank-evidence-data";
import type { SectionEvidence } from "./bank-evidence-types";
import type { LedgerKey } from "./remaster-cases";
import { py } from "./shared";

const evidence = {
  setup: setupEvidence,
  numbers: numbersEvidence,
  control: controlEvidence,
  functions: functionsEvidence,
  strings: stringsEvidence,
  lists: listsEvidence,
  files: filesEvidence,
  tkinter: tkinterEvidence,
} satisfies Record<LedgerKey, SectionEvidence>;

const diagnostics = {
  setup: setupDiagnostics,
  numbers: numbersDiagnostics,
  control: controlDiagnostics,
  functions: functionsDiagnostics,
  strings: stringsDiagnostics,
  lists: listsDiagnostics,
  files: filesDiagnostics,
  tkinter: tkinterDiagnostics,
} satisfies Record<LedgerKey, SectionEvidence>;

const difficultyOffset = { EASY: 0, MEDIUM: 2, HARD: 4 } as const;

export function beginnerEvidenceRevisions(
  stock: readonly BankQuestion[],
  moduleById: ReadonlyMap<string, LedgerKey>,
) {
  return evidenceRevisions(stock, moduleById, false);
}

export function beginnerDiagnosticRevisions(
  stock: readonly BankQuestion[],
  moduleById: ReadonlyMap<string, LedgerKey>,
) {
  return evidenceRevisions(stock, moduleById, true);
}

function evidenceRevisions(
  stock: readonly BankQuestion[],
  moduleById: ReadonlyMap<string, LedgerKey>,
  useDiagnostics: boolean,
) {
  const seen = new Map<string, number>();
  return stock.flatMap((question) => {
    const slot = slotKey(question);
    const index = seen.get(slot) ?? 0;
    seen.set(slot, index + 1);
    const position = index % 10;
    // Keep the original evidence mapping stable so a fresh provision and an upgrade agree.
    if (position >= 6 !== useDiagnostics || question.kind !== "SINGLE_CHOICE")
      return [];
    const pool = question.poolKey ?? "";
    const section =
      moduleById.get(pool) ?? moduleById.get(pool.replace(/-ledger-v1$/, ""));
    if (!section)
      throw new Error(`Unknown introductory Python question pool: ${pool}`);
    const which = position % 2;
    const variant = useDiagnostics
      ? Math.floor(index / 10) * 2 + Math.floor((position - 6) / 2)
      : Math.floor(index / 10) * 3 + Math.floor(position / 2);
    const cases = useDiagnostics ? diagnostics : evidence;
    const entry =
      cases[section][difficultyOffset[question.difficulty] + which]!(variant);
    const correct = (variant + which) % 3;
    const options = [...entry.choices.slice(1)];
    options.splice(correct, 0, entry.choices[0]);
    const prompt = (lang: 0 | 1) =>
      [entry.context[lang], py(entry.code).trim(), entry.ask[lang]].join(
        "\n\n",
      );
    return [
      {
        stock: question,
        entry,
        data: {
          prompt: prompt(0),
          promptVi: prompt(1),
          definition: { options, correct: [correct] },
          definitionVi: { options, correct: [correct] },
        },
      },
    ];
  });
}
