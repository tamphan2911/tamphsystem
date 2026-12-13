import {
  addCodingCompanion,
  companionLink,
  financeCompanion,
  introCompanion,
  mlCompanion,
  rCompanion,
} from "./coding-companions";
import { renderLegacyScienceHello, renderScienceCodingTask } from "./data-science-coding-companions";
import { renderChartAudit } from "./data-visualization/chart-audit-reference";
import { renderEconometricsCapstone } from "./econometrics/capstone-companions";
import { renderSqlProject } from "./sql/project-companion";
import { renderSqlLocal } from "./sql/local-companions";
import { renderDirectoryCapstone } from "./web-design-and-security/capstone-kit";
import { currentLedgerCase } from "./python-finance-lessons/ledger-contract-audit";
import { ledgerCases } from "./python-finance-lessons/remaster-cases";
import { introCodeStructure } from "./python-finance-lessons/code-structure";
import { localizeFirstNotebook } from "./python-finance-lessons/notebook-setup";
import { localizeSavingsCapstone, savingsCapstoneId } from "./python-finance-lessons/savings-capstone";
import { renderFinanceLab } from "./uel/finance-python-lab-structure";
import { financeConsoleExercises, financeConsoleStarter, financeConsoleStructure, renderFinanceMetricPractice } from "./uel/finance-console-companions";
import { mlCasework, modelProgram } from "./uel/machine-learning-remaster";
import { withMlCodeStructure } from "./uel/ml-code-structure";
import { courseFiles } from "./large-scale-data-analytics/contract";
import { renderDispatchProject } from "./large-scale-data-analytics/capstone-companion";
import { analyticsNotebookSupport } from "./large-scale-data-analytics/notebook-companions";
import { analyticsNotebookGroups } from "./large-scale-data-analytics/notebook-groups";
import {
  pythonPracticeCode,
  pythonPracticeSession,
} from "./uel/python-finance-practice";
import { rFinanceCodeTests, rFinanceSection } from "./uel/r-finance-remaster";
import { withAppliedRCompanion } from "./uel/r-applied/companions";

const rNotes = [
  "Use the example to trace each input before comparing the result. Read the comments in the solution and check the units and rounding against the task.",
  "Dò từng giá trị đầu vào trong ví dụ trước khi so kết quả. Xem ghi chú trong tệp lời giải rồi kiểm tra lại đơn vị và cách làm tròn theo đề bài.",
] as const;

export function withCodingLessonSupport(
  courseId: string,
  moduleId: string,
  id: string,
  initialCode: string | null,
  body: string | null,
  lang: 0 | 1,
) {
  const legacyHello = renderLegacyScienceHello(initialCode, body, lang);
  if (legacyHello) return legacyHello;
  if (!body) return body;
  if (courseId === "data-visualization") return renderChartAudit(id, body, lang) ?? body;
  if (courseId === "econometrics" || courseId === "econometrics-2") return renderEconometricsCapstone(id, body, lang);
  if (courseId === "sql") return renderSqlLocal(id, renderSqlProject(id, body, lang), lang);
  if (courseId === "web-design-and-security") return renderDirectoryCapstone(id, body, lang);
  if (id.startsWith("python-data-science-") || id.includes("-study-studios-v1-ds-")) {
    const science = renderScienceCodingTask(id, initialCode, body, lang);
    if (science) return science;
  }
  if (courseId === "large-scale-data-analytics")
    return analyticsNotebookSupport(
      analyticsNotebookGroups,
      moduleId,
      id,
      initialCode,
      renderDispatchProject(id, body, lang).replaceAll(
        `${courseFiles}/dispatch-exploration.ipynb`,
        `${courseFiles}/dispatch-exploration-${lang ? "vi" : "en"}.ipynb`,
      ),
      lang,
    );
  const section = moduleId.slice(courseId.length + 1);
  if (courseId === "financial-software-r") {
    body = withAppliedRCompanion(id, body, lang) ?? body;
  }
  if (courseId === "financial-software-python") {
    const consoleExercise = financeConsoleExercises.find((exercise) => exercise.id === id);
    if (consoleExercise && initialCode === financeConsoleStarter && body.includes(consoleExercise.rule[lang])) {
      return [
        lang ? "## Cấu trúc mã" : "## Code structure",
        financeConsoleStructure[lang],
        body,
        companionLink(consoleExercise.plan, lang),
        "::reading-answer",
        consoleExercise.interpretation[lang],
        companionLink(consoleExercise.plan, lang, true),
        "::end-reading-answer",
      ].join("\n\n");
    }
    const key = id.startsWith(`${moduleId}-`)
      ? id.slice(moduleId.length + 1)
      : id.slice(courseId.length + 1);
    const practice = pythonPracticeSession(section, key);
    if (
      practice &&
      initialCode === pythonPracticeCode(practice).initialCode &&
      body.includes(practice.contract[lang])
    ) {
      const heading = lang
        ? "\n\n## Hướng giải quyết\n\n"
        : "\n\n## Reasoned response\n\n";
      const at = body.indexOf(heading);
      const withHiddenResponse =
        at >= 0 &&
        !body.slice(at + heading.length).includes("\n## ") &&
        !body.slice(at).includes("::reading-answer")
          ? body.slice(0, at) +
            "\n\n::reading-answer\n\n" +
            body.slice(at + heading.length) +
            "\n\n::end-reading-answer"
          : body;
      return addCodingCompanion(
        withHiddenResponse,
        financeCompanion(section, practice.topic),
        lang,
        [
          "Use the solution notebook to trace how the input becomes each output field. It runs the same sample as the browser editor.",
          "Trong notebook lời giải, hãy theo dõi cách mã xử lý đầu vào để tạo từng phần của kết quả. Tệp dùng đúng dữ liệu mẫu trong trình chấm trên Learn.",
        ],
      );
    }

    const lab = renderFinanceLab(id, body, lang);
    if (lab) return lab;
    const guided = renderFinanceMetricPractice(id, body, lang);
    if (guided) return guided;
  }
  if (courseId === "introduction-to-python-in-finance") {
    if (id === "python-finance-setup-desktop-setup")
      return localizeFirstNotebook(body, lang);
    const explained = introCodeStructure(id, body);
    if (id === savingsCapstoneId) return localizeSavingsCapstone(explained, lang);
    const match = /^python-finance-([a-z]+)-ledger-submit-v1$/.exec(id)?.[1];
    const key =
      match && Object.hasOwn(ledgerCases, match)
        ? (match as keyof typeof ledgerCases)
        : undefined;
    const plan = key ? currentLedgerCase(key) : undefined;
    if (
      key &&
      plan &&
      initialCode?.includes(
        "def solve(data):\n    raise NotImplementedError",
      ) &&
      body.includes(plan.contract[lang])
    )
      return addCodingCompanion(
        explained,
        introCompanion(key),
        lang,
        plan.explanation,
      );
    return explained;
  }
  if (courseId === "machine-learning" && id === "machine-learning-ensembles-synthesis-v1" && body.includes("synthesis-application")) {
    return withMlCodeStructure("synthesis", body);
  }
  if (
    courseId === "machine-learning" &&
    id === `${moduleId}-uel-machine-learning-${section}-code`
  ) {
    const plan = mlCasework[section as keyof typeof mlCasework];
    if (
      plan &&
      initialCode === modelProgram("raise NotImplementedError") &&
      body.includes(plan.task[lang])
    )
      return addCodingCompanion(
        withMlCodeStructure(section, body),
        mlCompanion(section),
        lang,
        plan.explanation,
      );
  }
  if (
    courseId === "financial-software-r" &&
    id === `${moduleId}-${section}-r-code`
  ) {
    const plan = rFinanceSection(section);
    if (
      plan &&
      initialCode === rFinanceCodeTests(section)?.initialCode &&
      body.includes(plan.task[lang])
    )
      return addCodingCompanion(body, rCompanion(section), lang, rNotes);
  }
  return body;
}
