import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { spawnSync } from "node:child_process";
import {
  companionPath,
  financeCompanion,
  introCompanion,
  mlCompanion,
  rCompanion,
} from "../packages/db/prisma/learning-content/coding-companions";
import { ledgerCases, type LedgerKey } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import { currentLedgerCase, type LedgerTrial } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-contract-audit";
import {
  controlAndFunctionReadings,
} from "../packages/db/prisma/learning-content/python-finance-lessons/control-audit";
import { dataReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/data-audit";
import { basicsReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/basics-audit";
import { desktopReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/desktop-audit";
import { guidedReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/guided-audit";
import { foundationsNotebooks } from "../packages/db/prisma/learning-content/python-finance-lessons/foundations-notebooks";
import { earlyConceptNotebooks } from "../packages/db/prisma/learning-content/python-finance-lessons/early-concept-notebooks";
import { mediaReview } from "../packages/db/prisma/learning-content/python-finance-lessons/media-review";
import { mediaNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/media-notebooks";
import { studioOverviews } from "../packages/db/prisma/learning-content/python-finance-lessons/studio-overview-notebooks";
import { boundaryBasicsReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/boundary-audit-basics";
import { boundaryDataReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/boundary-audit-data";
import {
  consoleCompanion,
  consoleNotebookChecks,
  consoleNotebookProgram,
  consolePracticeCases,
  introConsoleNotebooks,
} from "../packages/db/prisma/learning-content/python-finance-lessons/applied-notebooks";
import { readingNotebook, type NotebookReading } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { ledgerWorkedReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-worked-audit";
import { studioNotebook, studioTraceNotebooks, studioWorkshopNotebooks } from "../packages/db/prisma/learning-content/python-finance-lessons/studio-practice-notebooks";
import {
  legacyNotebook,
  legacyPractice,
} from "../packages/db/prisma/learning-content/python-finance-lessons/legacy-practice";
import {
  mlCasework,
  mlFunction,
} from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import {
  pythonPractice,
  pythonPracticePackages,
} from "../packages/db/prisma/learning-content/uel/python-finance-practice";
import { financeLabPractices, financeLabSetup } from "../packages/db/prisma/learning-content/uel/finance-python-lab-structure";
import { rFinanceSections } from "../packages/db/prisma/learning-content/uel/r-finance-remaster";
import { appliedRCompanions, appliedRScript } from "../packages/db/prisma/learning-content/uel/r-applied/companions";
import { legacyScienceHelloPlan, legacyScienceHelloTask, scienceCodingPlans, scienceStudioCoding } from "../packages/db/prisma/learning-content/data-science-coding-companions";
import { chartAuditInterpretation, chartAuditPlan, chartAuditReference } from "../packages/db/prisma/learning-content/data-visualization/chart-audit-reference";
import { dispatchProjectCheck, dispatchProjectCode, dispatchProjectPlan, dispatchProjectSetup } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone-companion";
import { econometricsReferences } from "../packages/db/prisma/learning-content/econometrics/capstone-companions";
import { sqlProjectCheck } from "../packages/db/prisma/learning-content/sql/project-companion";
import { sqlLocalPath, sqlLocalPlans } from "../packages/db/prisma/learning-content/sql/local-companions";
import { directoryKitCheck, directoryKitReadme, directoryKitRoot } from "../packages/db/prisma/learning-content/web-design-and-security/capstone-kit";
import {
  kernelCode,
  kernelCompare,
  kernelNotes,
  pythonKernelTitle,
} from "../packages/db/prisma/learning-content/uel/python-kernel-lesson";
import { courseFiles } from "../packages/db/prisma/learning-content/large-scale-data-analytics/contract";
import { analyticsNotebookPath, analyticsNotebookProgram } from "../packages/db/prisma/learning-content/large-scale-data-analytics/notebook-companions";
import { analyticsNotebookGroups } from "../packages/db/prisma/learning-content/large-scale-data-analytics/notebook-groups";
import { mlLessonCompanion, mlLessonNotebooks, mlNotebookTask } from "../packages/db/prisma/learning-content/uel/ml-lesson-notebooks";
import { mlAppliedCompanion, mlAppliedNotebooks, mlAppliedSetup } from "../packages/db/prisma/learning-content/uel/ml-applied-notebooks";
import { mlArimaOrdersNotebook } from "../packages/db/prisma/learning-content/uel/ml-regression-coverage";
import { firstNotebookCompanion } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-setup";
import { savingsCapstoneDir } from "../packages/db/prisma/learning-content/python-finance-lessons/savings-capstone";
import { financeConsoleExercises, financeConsoleStructure } from "../packages/db/prisma/learning-content/uel/finance-console-companions";

type Text = readonly [string, string];
type NotebookCell = { cell_type: "markdown" | "code"; source: string };
const markdown = (source: string): NotebookCell => ({
  cell_type: "markdown",
  source,
});
const code = (source: string): NotebookCell => ({
  cell_type: "code",
  source: source.trim(),
});
function write(path: string, text: string) {
  const file = `apps/web/public${path}`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text + "\n", "utf8");
}
function notebook(path: string, cells: NotebookCell[]) {
  write(
    path,
    JSON.stringify(
      {
        cells: cells.map((cell, i) => ({
          ...cell,
          id: `step-${i + 1}`,
          metadata: {},
          ...(cell.cell_type === "code" && {
            execution_count: null,
            outputs: [],
          }),
        })),
        metadata: {
          kernelspec: {
            display_name: "Python 3",
            language: "python",
            name: "python3",
          },
          language_info: { name: "python" },
        },
        nbformat: 4,
        nbformat_minor: 5,
      },
      null,
      1,
    ),
  );
}
const pythonLiteralJson = (value: unknown) =>
  JSON.stringify(JSON.stringify(value));
const sampleCode = ([input, result]: readonly [unknown, unknown]) =>
  `import json\n\ndata = json.loads(${pythonLiteralJson(input)})\nexpected = json.loads(${pythonLiteralJson(result)})`;
const start = "def solve(data):\n    return NotImplemented";
type Plan = ReturnType<typeof introCompanion>;

for (const task of sqlLocalPlans) for (const lang of [0, 1] as const) for (const solution of [false, true]) {
  const notes = task.stem === "workshop-check-csv"
    ? (lang ? "-- Chạy bằng psql trong thư mục chứa import-batch.csv (lệnh copy không chạy trong Query Tool)." : "-- Run with psql from the folder containing import-batch.csv; the copy command is not Query Tool SQL.")
    : (lang ? "-- Chạy trong PostgreSQL thực hành, trong cùng một cửa sổ kết nối." : "-- Use a PostgreSQL practice database in one connection.");
  write(sqlLocalPath(task.stem, lang, solution), [notes, "-- " + task.flow[lang], "BEGIN;", solution ? task.solution : task.starter, "ROLLBACK;"].join("\n\n"));
}

for (const lang of [0, 1] as const) for (const solution of [false, true]) {
  const root = "apps/web/public" + directoryKitRoot;
  const locale = lang ? "vi" : "en";
  const suffix = lang ? "-vi" : "";
  const read = (file: string) => readFileSync(root + "/" + file, "utf8").replaceAll("\r\n", "\n");
  let html = read("behavior-directory" + suffix + ".html.txt");
  let hours = read("directory-hours" + suffix + ".mjs.txt");
  let notices = read("async-directory" + suffix + ".html.txt");
  let noticesXml = read("directory-notices.xml.txt");
  const noticesJson = JSON.parse(read("directory-notices.json"));
  const approval = JSON.parse(read("directory-restore-evidence.json"));
  const snapshot = JSON.parse(read("directory-snapshot.json"));
  let candidate = JSON.parse(read("directory-candidate.json"));
  if (solution) {
    const name = lang ? "Phòng học yên tĩnh" : "Quiet study";
    html = html.replace("</tbody>", "  <tr><th scope=\"row\">" + name + "</th><td>C4</td><td>10:00 " + (lang ? "đến" : "to") + " 14:00</td></tr>\n          </tbody>")
      .replace("</select>", '  <option value="quiet-study">' + name + "</option>\n              </select>");
    hours = hours.replace("]);", '  Object.freeze({ id: "quiet-study", opens: 10, closes: 14 }),\n]);');
    notices = notices.replace("</p>", " " + name + ": C4.</p>");
    const label = { en: "Quiet study: use the east stairs", vi: "Phòng học yên tĩnh: đi cầu thang phía đông" };
    noticesJson.push({ label, room: "C4" });
    noticesXml = noticesXml.replace("</notices>", '  <notice room="C4">\n    <en>' + label.en + "</en>\n    <vi>" + label.vi + "</vi>\n  </notice>\n</notices>");
    const service = { id: "quiet-study", room: "C4", opens: 10, closes: 14 };
    approval.expectedRevision = snapshot.revision = "approved-016";
    approval.approvedServices.push(service);
    snapshot.services.push(service);
    candidate = { revision: snapshot.revision, services: snapshot.services.map((row: typeof service) => row.id === service.id ? { ...row, room: "C5" } : row) };
  }
  const formatted = (raw: unknown) => JSON.stringify(raw, null, 2) + "\n";
  const files = {
    "README.md": directoryKitReadme[lang],
    "directory.html": html,
    "notices.html": notices,
    "directory.css": read("responsive-directory.css.txt"),
    "directory-hours.mjs": hours,
    "directory-behavior.mjs": read("directory-behavior.mjs.txt"),
    "directory-notices.mjs": read("directory-notices.mjs.txt"),
    "directory-notices.json": formatted(noticesJson),
    "directory-notices.xml": noticesXml,
    "directory-notices-empty.json": read("directory-notices-empty.json"),
    "directory-notices-empty.xml": read("directory-notices-empty.xml.txt"),
    "check-directory-restore.mjs": read("check-directory-restore" + suffix + ".mjs.txt"),
    "verify-capstone.mjs": directoryKitCheck,
    "directory-restore-evidence.json": formatted(approval),
    "directory-snapshot.json": formatted(snapshot),
    "directory-candidate.json": formatted(candidate),
    "directory-restored.json": formatted(snapshot),
  };
  const zipped = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import json, sys, zipfile",
    "with zipfile.ZipFile(sys.argv[1], 'w') as archive:",
    "    for name, content in json.load(sys.stdin.buffer).items():",
    "        item = zipfile.ZipInfo(name, date_time=(2025, 1, 1, 0, 0, 0))",
    "        archive.writestr(item, content.encode('utf-8'), compress_type=zipfile.ZIP_DEFLATED)",
  ].join("\n"), root + "/directory-capstone-" + (solution ? "solution-" : "starter-") + locale + ".zip"], {
    input: JSON.stringify(files), encoding: "utf8", timeout: 15000,
  });
  if (zipped.status !== 0) throw new Error(zipped.error?.message ?? zipped.stderr);
}

for (const locale of ["en", "vi"] as const) {
  const root = "/course-materials/practice/sql/";
  const starter = readFileSync("apps/web/public" + root + "close-project-starter-" + locale + ".sql", "utf8");
  const method = readFileSync("apps/web/public" + root + "close-calibration-solution-" + locale + ".sql", "utf8");
  const section = method.indexOf("CREATE TEMP VIEW close_report AS");
  const header = locale === "vi"
    ? "-- Lời giải tham khảo. Chạy trong cơ sở dữ liệu thực hành riêng.\n-- Đối chiếu số dòng theo kỳ và theo nguồn, rồi thử thay đổi trong savepoint."
    : "-- Reference solution. Run in a separate practice database.\n-- Compare period and source counts, then verify a saved change.";
  write(root + "close-project-solution-" + locale + ".sql", [
    header,
    starter.slice(0, starter.indexOf("CREATE TEMP VIEW close_report AS")).trimEnd(),
    method.slice(section, method.lastIndexOf("ROLLBACK;")).trimEnd(),
    locale === "vi"
      ? sqlProjectCheck.replace("-- Verify the report against independently counted source rows.", "-- So báo cáo với số dòng được đếm độc lập từ nguồn.")
      : sqlProjectCheck,
  ].join("\n\n"));
}

for (const item of econometricsReferences) for (const lang of [0, 1] as const) {
  write(companionPath(item.plan, lang, true), item.program(lang));
}

const dispatchProjectNotes: Text[] = [
  ["## 1. Validate keys\nReject blank or duplicate IDs and composite route keys. Use an anti-join to list scan-only IDs.", "## 1. Kiểm tra khóa\nTừ chối mã vận đơn hoặc khóa ghép của tuyến bị trống hay trùng. Dùng anti-join để tìm mã chỉ có trong nguồn quét."],
  ["## 2. Classify the joined records\nKeep every manifest row. Check scan validity before checking for a conflict. Preserve the distinction between a missing route and a blank distance.", "## 2. Phân loại các dòng đã nối\nGiữ mọi dòng điều phối. Kiểm tra lượt quét có hợp lệ rồi mới so điểm trung chuyển. Phân biệt tuyến không khớp và tuyến có mặt nhưng thiếu quãng đường."],
  ["## 3. Summarize by hub\nReport the state counts, coverage and on-time share among measured deliveries. Use a missing result rather than zero when the denominator is zero.", "## 3. Tổng hợp theo điểm trung chuyển\nBáo số đếm theo trạng thái, tỷ lệ có số đo và tỷ lệ đúng hẹn trong số đơn có số đo. Khi mẫu số bằng 0, để kết quả thiếu thay vì ghi 0."],
  ["## 4. Rerun with one correction\nChange scan 0907 to COAST in memory. Check unchanged counts and input hashes. Run again on unchanged copies in another folder and compare the outputs.", "## 4. Chạy lại sau một điều chỉnh\nĐổi lượt quét 0907 sang COAST trong bộ nhớ. Kiểm tra số đếm không đổi và mã băm của tệp gốc. Chạy lại trên bản sao không chỉnh sửa trong thư mục khác rồi so kết quả."],
];
for (const lang of [0, 1] as const) for (const solution of [false, true]) {
  notebook(companionPath(dispatchProjectPlan, lang, solution), [
    markdown(lang ? "# Bài tổng hợp Big Data: đối chiếu vận đơn\nĐặt ba tệp dữ liệu cạnh notebook. Dùng Python 3.12, Java 17 và PySpark 3.5.10. Chạy các ô theo thứ tự."
      : "# Big Data capstone: dispatch audit\nKeep the three data files beside the notebook. Use Python 3.12, Java 17, and PySpark 3.5.10. Run cells in order."),
    code(dispatchProjectSetup),
    ...dispatchProjectNotes.flatMap((note, i) => [
      markdown(note[lang]),
      code(solution ? dispatchProjectCode[i]! : lang ? "# Viết mã ở đây." : "# Write your code here."),
    ]),
    ...(solution ? [markdown(dispatchProjectCheck[lang])] : []),
    code("spark.stop()"),
  ]);
}

for (const lang of [0, 1] as const) {
  const path = companionPath(chartAuditPlan, lang);
  const { cells } = JSON.parse(readFileSync("apps/web/public" + path, "utf8")) as { cells: NotebookCell[] };
  const lesson = lang
    ? "Đây là mã tham khảo để đối chiếu sau khi tự làm. Các bảng in cùng ba ảnh PNG sẽ xuất hiện khi chạy từ đầu."
    : "Use this reference after attempting the project. Run from the top to produce the tables and all three PNG files.";
  const alternatives = lang
    ? "Mô tả hình: tỷ lệ đúng hạn là 9/15 tại quầy và 6/14 trực tuyến; thời gian chờ không quá 8 phút là 9/12 và 4/10 trong số các lượt có ghi nhận; số lượt hoàn thành tại quầy là 3, 4, 5, còn trực tuyến là 4, thiếu báo cáo, 6 từ tháng 10 đến tháng 12. Nguồn: nhật ký giả lập, chốt ngày 31/12/2025."
    : "Text alternatives: on-time shares are 9/15 for desk and 6/14 for online; waits at or below 8 minutes are 9/12 and 4/10 among recorded waits; monthly completions from October to December are 3, 4, 5 for desk and 4, unreported, 6 for online. Source: fictional request log, December 31, 2025 cutoff.";
  notebook(companionPath(chartAuditPlan, lang, true), [
    markdown(lesson),
    ...cells.map((cell, i) => {
      if (i === 3) return code(chartAuditReference[0]);
      if (i === 5) return code(chartAuditReference[1]);
      if (i === 7) return code(chartAuditReference[2]);
      return cell.cell_type === "code" ? code(cell.source) : markdown(cell.source);
    }),
    code(chartAuditReference[3]),
    markdown(alternatives + "\n\n" + chartAuditInterpretation[lang]),
  ]);
}

for (const lang of [0, 1] as const) {
  for (const solution of [false, true]) {
    notebook(companionPath(legacyScienceHelloPlan, lang, solution), [
      markdown(legacyScienceHelloTask[lang]),
      code(solution
        ? 'def say_hello():\n    print("Hello World!")'
        : lang ? "def say_hello():\n    # Thay pass bằng lệnh in.\n    pass" : "def say_hello():\n    # Replace pass with a print statement.\n    pass"),
      markdown(lang ? "Chạy ô dưới để gọi hàm." : "Run the next cell to call the function."),
      code("say_hello()"),
      ...(solution ? [code('from contextlib import redirect_stdout\nfrom io import StringIO\n\noutput = StringIO()\nwith redirect_stdout(output):\n    say_hello()\nassert output.getvalue() == "Hello World!\\n"')] : []),
    ]);
  }
}

for (const task of scienceCodingPlans) {
  const vars = task.unit.vars.join(", ");
  const reference = task.unit.stages[2].code;
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(task.plan, lang, solution), [
        markdown(`# ${task.unit.title[lang]}\n\n${task.flow.map((part) => "- " + part[lang]).join("\n")}\n\n${task.unit.labGoal[lang]}`),
        markdown(lang ? "Chọn dòng 0 để chạy ví dụ đầu hoặc dòng 1 để thử trường hợp biên." : "Select row 0 for the first sample or row 1 for the boundary case."),
        code(`cases = ${JSON.stringify(task.cases.map(({ input }) => input))}\nrow = 0\n${vars} = cases[row]`),
        markdown(lang ? "Viết phần xử lý bên dưới, rồi chạy ô. Chỉ in một số nguyên, không kèm nhãn." : "Write the calculation below and run the cell. Print one integer without a label."),
        code(solution ? reference : lang ? "# Viết mã ở đây." : "# Write your code here."),
        ...(solution ? [
          markdown(task.unit.stages[2].explain[lang]),
          code(`from contextlib import redirect_stdout\nfrom io import StringIO\n\nfor (${vars}), expected in zip(cases, ${JSON.stringify(task.cases.map(({ expected }) => expected))}):\n    output = StringIO()\n    with redirect_stdout(output):\n${reference.split("\n").map((line) => "        " + line).join("\n")}\n    assert output.getvalue().strip() == str(expected)`),
        ] : []),
      ]);
    }
  }
}

for (const item of appliedRCompanions) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      write(companionPath(item.plan, lang, solution), appliedRScript(item, lang, solution));
    }
  }
}

const savingsNotes: Text[] = [
  ["Return (Decimal principal, Decimal rate in percent, int years).", "Trả về (tiền gốc kiểu Decimal, lãi suất phần trăm kiểu Decimal, số năm kiểu int)."],
  ["TODO: Trim each field. Validate format and range; raise ValueError on an invalid field.", "TODO: Bỏ khoảng trắng hai đầu. Kiểm tra định dạng và khoảng giá trị; báo ValueError nếu dữ liệu sai."],
  ["Return the projected balance as a Decimal, rounded to cents at the end.", "Trả về số dư kiểu Decimal. Chỉ làm tròn đến hai chữ số thập phân ở bước cuối."],
  ["TODO: Calculate the balance, then use quantize(CENT, rounding=ROUND_HALF_UP).", "TODO: Tính số dư, sau đó làm tròn bằng quantize(CENT, rounding=ROUND_HALF_UP)."],
  ["Connect three raw field values to a display message without importing Tkinter.", "Đọc ba ô nhập và gửi thông báo ra giao diện mà không cần nhập Tkinter ở đây."],
  ["TODO: Call read_fields() once. Parse and calculate, then call show_message(text).", "TODO: Gọi read_fields() một lần. Kiểm tra dữ liệu, tính số dư rồi gọi show_message(text)."],
  ['On ValueError, show "Error: " followed by a useful message instead.', 'Nếu gặp ValueError, hiển thị "Error: " kèm lý do cụ thể.'],
  ["The input bounds use at most 12 principal digits and at most", "Theo giới hạn đề bài, tiền gốc có tối đa 12 chữ số và"],
  ["7 digits per annual factor, repeated no more than 50 times.", "hệ số tăng mỗi năm có tối đa 7 chữ số, lũy thừa không quá 50."],
];
for (const folder of ["", "reference/"]) {
  for (const file of ["savings_core.py", "savings_app.py"]) {
    const source = readFileSync("apps/web/public" + savingsCapstoneDir + "/" + folder + file, "utf8");
    const localized = savingsNotes.reduce(
      (program, [english, vietnamese]) => program.replaceAll(english, vietnamese),
      source,
    );
    const annotated = folder && file === "savings_app.py"
      ? localized
          .replace("    try:\n", "    # Kiểm tra dữ liệu trước; nếu sai thì hiển thị lỗi và dừng lượt tính này.\n    try:\n")
          .replace("    balance = ", "    # Dữ liệu hợp lệ: tính số dư và thay nội dung thông báo hiện tại.\n    balance = ")
      : localized;
    write(savingsCapstoneDir + "/vi/" + folder + file, annotated.trimEnd());
  }
}

for (const exercise of [...financeConsoleExercises, ...scienceStudioCoding]) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(exercise.plan, lang, solution), [
        markdown(`# ${exercise.title[lang]}\n\n${financeConsoleStructure[lang]}`),
        markdown(exercise.inputs.map((name, i) => `- \`${"abc"[i]}\`: ${name[lang]}`).join("\n")),
        markdown(lang ? "Chọn 1 để thử mẫu đầu hoặc 3 nếu bạn đang làm bài thực hành có hướng dẫn." : "Select 1 for the first sample or 3 for the guided practice case."),
        code(`cases = ${JSON.stringify(exercise.examples.map(({ input }) => input))}\ncase_number = 1\na, b, c = cases[case_number - 1]`),
        markdown(exercise.rule[lang]),
        code(solution ? exercise.solution : "answer = None"),
        markdown(lang ? "Chạy ô sau để xem kết quả." : "Run the next cell to display the result."),
        code(`if answer is not None:\n    print(format(round(answer, 4), ".12g"))\nelse:\n    print("TODO")`),
        ...(solution ? [
          markdown(exercise.interpretation[lang]),
          code(`for (a, b, c), expected in zip(cases, ${JSON.stringify(exercise.examples.map(({ expected }) => expected))}):\n${exercise.solution.split("\n").map((s) => "    " + s).join("\n")}\n    assert round(answer, 4) == expected`),
        ] : []),
      ]);
    }
  }
}

for (const lang of [0, 1] as const) {
  for (const solution of [false, true]) {
    notebook(companionPath(firstNotebookCompanion, lang, solution), [
      markdown(lang ? "# Notebook Python đầu tiên" : "# Your first Python notebook"),
      markdown(lang
        ? "## 1. Kiểm tra kernel\nÔ đầu in phiên bản và đường dẫn Python. Notebook không cần thư viện bổ sung."
        : "## 1. Check the kernel\nThe first cell prints the Python version and interpreter path. No extra libraries are required."),
      code("import sys\n\nprint(sys.version.split()[0])\nprint(sys.executable)"),
      markdown(lang
        ? "## 2. Gán đầu vào\nPhép gán đặt giá trị cho hai biến. Tiền tính theo nghìn đồng."
        : "## 2. Assign inputs\nAssignment binds values to two names. Amounts are in thousands of VND."),
      code("opening_balance = 1200\ndeposit = 150"),
      markdown(lang
        ? "## 3. Tính và in kết quả\nÔ sau đọc hai biến từ kernel. Sau lần chạy đầu, đổi khoản nộp thành 200, rồi chạy lại cả hai ô."
        : "## 3. Calculate and display\nThis cell reads the two values from the kernel. After the first run, change the deposit to 200 and rerun both cells."),
      code("balance = opening_balance + deposit\nprint(balance)"),
      ...(solution ? [
        markdown(lang
          ? "## Đối chiếu\nKiểm tra độc lập cả hai khoản nộp. Nếu chỉ chạy lại ô tính sau khi sửa, trạng thái cũ trong kernel chưa thay đổi."
          : "## Check both runs\nVerify the results for both deposits independently. Only rerunning the calculation after editing leaves the previous input in the kernel."),
        code("assert opening_balance + 150 == 1350\nassert opening_balance + 200 == 1400\nprint(1400)"),
      ] : []),
    ]);
  }
}

function exercise(
  plan: Plan,
  title: Text,
  contract: Text,
  body: string,
  sample: readonly [unknown, unknown],
  explanation?: Text,
  packages: readonly string[] = [],
  additional: readonly LedgerTrial[] = [],
) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(plan, lang, solution), [
        markdown(
          `# ${title[lang]}${solution ? (lang ? " — Lời giải" : " — Solution") : ""}\n\n${contract[lang]}`,
        ),
        markdown(
          lang
            ? `## 1. Chuẩn bị và đọc dữ liệu mẫu\nMở tệp trong Jupyter Notebook và chạy theo thứ tự. ${packages.length ? `Cần cài ${packages.join(", ")} vào môi trường của kernel đang chọn.` : "Không cần cài thêm thư viện."} Ô bên dưới đưa dữ liệu mẫu và kết quả cần đối chiếu vào biến Python.`
            : `## 1. Set up and read the sample\nOpen the file in Jupyter Notebook and run the cells in order. ${packages.length ? `Install ${packages.join(", ")} in the environment for the selected kernel.` : "No extra packages are required."} The cell below loads the sample and expected result as Python values.`,
        ),
        code(additional.length
          ? `import json\n\ncases = json.loads(${pythonLiteralJson([sample, ...additional])})`
          : sampleCode(sample)),
        markdown(
          `${lang ? "## 2. Viết hàm xử lý" : "## 2. Implement the function"}\n${solution ? (explanation?.[lang] ?? (lang ? "Đọc từ đầu vào đến từng giá trị trả về; đối chiếu với quy tắc ở đầu tệp." : "Trace the input through each operation and match the returned values to the contract.")) : lang ? "Thay `return NotImplemented` bằng mã của bạn. Giữ tên hàm và không sửa dữ liệu mẫu để khớp kết quả." : "Replace `return NotImplemented` with your code. Keep the function name and do not change the sample simply to match the output."}`,
        ),
        code(solution ? mlFunction(body) : start),
        markdown(
          additional.length
            ? lang
              ? "## 3. Chạy đủ các ca kiểm thử\nÔ dưới chạy cùng bộ đầu vào với trình chấm trên Learn. Đọc dòng báo lỗi để biết ca nào chưa đúng. Khi nộp, chỉ chuyển phần thân hàm, không chép dữ liệu kiểm thử."
              : "## 3. Run all test cases\nThis cell uses the same inputs as the Learn grader. Read the assertion to identify a failing case. When submitting, transfer only the function body, not the test data."
            : lang
            ? "## 3. Kiểm tra trước khi nộp\nChạy ô này để so kết quả với mẫu. Nếu thử bộ dữ liệu khác, hãy cập nhật cả `data` và `expected` rồi chạy lại. Khi đưa mã vào Learn, chỉ chuyển phần thân của hàm, không chép dữ liệu mẫu."
            : "## 3. Check before submitting\nRun this cell to compare with the sample. For a new trial, update both `data` and `expected`, then rerun. When you submit in Learn, transfer only the function body, not the sample inputs.",
        ),
        code(additional.length
          ? "for data, expected in cases:\n    result = solve(data)\n    if result is NotImplemented:\n        print('TODO')\n        break\n    assert result == expected, (data, result, expected)\n    print(json.dumps(result, ensure_ascii=False))"
          : "result = solve(data)\nif result is not NotImplemented:\n    print(json.dumps(result, ensure_ascii=False))\n    assert result == expected, (result, expected)"),
      ]);
    }
  }
}

for (const key of Object.keys(ledgerCases) as LedgerKey[]) {
  const item = currentLedgerCase(key);
  exercise(
    introCompanion(key),
    item.title,
    item.contract,
    item.solution,
    item.cases[0]!,
    item.explanation,
    [],
    item.cases.slice(1),
  );
}

for (const plan of legacyPractice) {
  const examples = [plan.cases[0], plan.cases[1]];
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      const script = solution
        ? plan.solution
        : plan.starter.replace(
            "# Write your solution here.",
            "raise NotImplementedError",
          );
      notebook(companionPath(legacyNotebook(plan), lang, solution), [
        markdown(
          (lang ? "# Luyện Python với dữ liệu đầu vào" : "# Practice Python with program input") +
            (solution ? (lang ? " (lời giải)" : " (solution)") : "") +
            "\n\n" + plan.task[lang],
        ),
        markdown(
          lang
            ? "## 1. Chuẩn bị hai đầu vào\nChạy các ô theo thứ tự trong Jupyter Notebook. Mỗi cặp gồm một dòng đầu vào và các dòng phải in ra. Không cần cài thêm thư viện."
            : "## 1. Prepare two inputs\nRun the cells in order in Jupyter Notebook. Each pair contains one input line and the expected printed lines. No extra packages are required.",
        ),
        code(
          `import json\nfrom contextlib import redirect_stdout\nfrom io import StringIO\n\nexamples = json.loads(${pythonLiteralJson(examples)})`,
        ),
        markdown(
          lang
            ? "## 2. Viết hoặc đọc phần xử lý\nTrong notebook, hàm bên dưới cấp một dòng cho `input()` để mỗi lần thử chạy độc lập. Hãy thay dòng `raise NotImplementedError` bằng phần xử lý nếu bạn đang dùng tệp thực hành."
            : "## 2. Write or read the program\nThe function below supplies one line to `input()` so each example runs independently. In the practice notebook, replace `raise NotImplementedError` with your implementation.",
        ),
        code(
          ["def run_program(line):", "    input = lambda: line",
            ...script.trimEnd().split("\n").map((line) => line && "    " + line),
          ].join("\n"),
        ),
        markdown(
          lang
            ? "## 3. Chạy và đối chiếu\nThử thêm một đầu vào khác. Khi nộp trên Learn, gõ phần xử lý vào chỗ tương ứng trong trình soạn thảo; không đưa hàm bọc, dòng `input = ...` hay dữ liệu thử vào đó."
            : "## 3. Run and compare\nTry one more input. On Learn, type your implementation into the matching part of the editor. Leave the wrapper function, the `input = ...` line and sample data in the notebook.",
        ),
        code(
          [
            "for line, expected in examples:",
            "    stream = StringIO()",
            "    try:",
            "        with redirect_stdout(stream):",
            "            run_program(line)",
            "    except NotImplementedError:",
            '        print("TODO")',
            "        break",
            '    actual = stream.getvalue().rstrip("\\n")',
            "    assert actual == expected, (line, actual, expected)",
            "    print(actual)",
          ].join("\n"),
        ),
      ]);
    }
  }
}
for (const plan of introConsoleNotebooks) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(consoleCompanion(plan), lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.task[lang]}\n\n${plan.format[lang]}`),
        markdown(lang ? "## 1. Dữ liệu để kiểm thử\nMỗi cặp gồm một dòng đầu vào và kết quả cần in." : "## 1. Test data\nEach pair contains an input line and the expected printed result."),
        code(consolePracticeCases(plan)),
        markdown((lang ? "## 2. Chương trình\n" : "## 2. Program\n") + (solution ? plan.explanation[lang] : lang
          ? "Thay dòng raise NotImplementedError bằng mã của bạn. Hàm run_case cấp một dòng cho input() để có thể chạy nhiều lần trong notebook."
          : "Replace raise NotImplementedError with your code. The run_case wrapper supplies one line to input() so you can run several trials in the notebook.")),
        code(consoleNotebookProgram(plan, solution)),
        markdown(lang
          ? "## 3. Chạy các ca\nMỗi lần thử lấy một dòng đầu vào mới. Khi nộp trên Learn, chỉ chuyển phần mã vừa viết vào chỗ còn trống; không chép hàm bọc hoặc dữ liệu kiểm thử."
          : "## 3. Run the cases\nEach trial gets a fresh input line. In the Learn editor, transfer only your implementation to the empty part of the starter; leave the wrapper and test data in the notebook."),
        code(consoleNotebookChecks),
      ]);
    }
  }
}

const analyticsPlans = analyticsNotebookGroups.flatMap((group) =>
  group.plans.map((plan) => ({ ...plan, group })),
);
for (const plan of analyticsPlans) {
  const { exercise, sample, explanation, walkthrough, group, sql } = plan;
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      const editable = analyticsNotebookProgram(plan, solution);
      const expected = walkthrough
        ? `\n\n${lang ? "Kết quả cần in từ mẫu này:" : "Expected output for this sample:"}\n\n\`\`\`text\n${sample[1]}\n\`\`\``
        : "";
      const input = group.multilineInput
        ? `[\n${sample[0].split("\n").map((line) => `    ${JSON.stringify(line)},`).join("\n")}\n]`
        : JSON.stringify(sample[0]);
      notebook(analyticsNotebookPath(group, exercise.key, lang, solution), [
        markdown(`# ${lang ? exercise.titleVi : exercise.title}${solution ? (lang ? " (lời giải)" : " (solution)") : ""}\n\n${lang ? exercise.contentVi : exercise.content}`),
        markdown((lang
          ? "## 1. Dữ liệu để thử\nDùng kernel Python 3 của Jupyter Notebook. Không cần Spark, thư viện ngoài hay tệp dữ liệu. Ô mã bên dưới chứa một mẫu mới, không phải ca chấm trên Learn."
          : "## 1. Sample input\nUse a Python 3 kernel in Jupyter Notebook. No Spark, extra packages or input files are needed. The cell below contains a new example, not a Learn grading case.") + expected),
        code(`from pathlib import Path
from tempfile import TemporaryDirectory

workspace = TemporaryDirectory(prefix="analytics-notebook-")
program_file = Path(workspace.name) / "analytics_exercise.py"
${group.multilineInput ? `sample_lines = ${input}\nsample_input = "\\n".join(sample_lines)` : `sample_input = ${input}`}${sql ? "\n\nimport json\n\nsample_input = json.dumps(json.loads(sample_input)) + \"\\n\"" : ""}
expected = ${JSON.stringify(sample[1])}`),
        markdown((lang ? "## 2. Chương trình\n" : "## 2. Program\n") + (solution ? [explanation[lang], walkthrough?.[lang]].filter(Boolean).join("\n\n") : sql
          ? (lang ? "Chỉ thay câu SELECT mẫu trong `query`. Ô này dùng SQLite có sẵn trong Python để tạo bảng tạm. Mã mẫu chưa trả dòng nào, nên kết quả ban đầu chưa phải đáp án." : "Replace only the sample SELECT inside `query`. This cell uses Python's built-in SQLite to create temporary tables. The placeholder returns no rows, so its initial output is not the answer.")
          : lang
          ? "Giữ phần đọc đầu vào và thay dòng `raise NotImplementedError` bằng mã của bạn. Ô chạy thử sẽ cấp đầu vào chuẩn cho đoạn mã này."
          : "Keep the input reader and replace `raise NotImplementedError` with your code. The test cell supplies standard input to this program.")),
        code(`%%writefile "{program_file}"\n${editable}`),
        markdown(sql ? (lang
          ? "## 3. Chạy và đối chiếu\nSau khi sửa SQL, chạy lại ô chương trình rồi chạy ô này. Khi nộp trên Learn, chỉ đưa câu SQL vào `query`; giữ phần khởi tạo SQLite có sẵn trong trình soạn thảo."
          : "## 3. Run and compare\nAfter editing the SQL, rerun the program cell and then this one. In Learn, paste only the SQL into `query`; keep the editor's SQLite setup.") : lang
          ? "## 3. Chạy và đối chiếu\nChạy lại ô chương trình mỗi khi sửa mã, rồi chạy ô này. Khi nộp trên Learn, chỉ dùng mã trong tệp `analytics_exercise.py`, không đưa lệnh `%%writefile` hoặc ô chạy thử vào trình chấm."
          : "## 3. Run and compare\nAfter editing, rerun the program cell, then this cell. In Learn, use only the Python in `analytics_exercise.py`; do not submit the `%%writefile` command or this test cell."),
        code(`import subprocess
import sys

result = subprocess.run(
    [sys.executable, str(program_file)],
    input=sample_input, text=True, capture_output=True, timeout=15,
)
if result.returncode and result.stderr.rstrip().endswith("NotImplementedError"):
    print("TODO")
elif result.returncode:
    raise RuntimeError(result.stderr)
else:
    actual = result.stdout.rstrip("\\n")
    print(actual)
    ${sql && !solution ? `if ${JSON.stringify(sql.placeholder)} not in program_file.read_text(encoding="utf-8"):\n        ` : ""}assert actual == expected, (actual, expected)`),
      ]);
    }
  }
}

for (const lang of [0, 1] as const) {
  for (const solution of [false, true]) {
    for (const plan of studioWorkshopNotebooks) {
      notebook(companionPath(studioNotebook(plan.id, "workshop"), lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.header[lang]}`),
        markdown((lang ? "## 1. Chạy lại ba tình huống\n\n" : "## 1. Reproduce the three cases\n\n") + plan.predict[lang]),
        code(plan.python),
        markdown(plan.read[lang]),
        markdown((lang ? "## 2. Thực hành với dữ liệu khác\n\n" : "## 2. Practice on different inputs\n\n") + plan.task[lang] +
          (solution ? "\n\n" + plan.answer[lang] : "")),
        code(solution ? plan.solution.code : plan.starter),
      ]);
    }
    for (const plan of studioTraceNotebooks) {
      notebook(companionPath(studioNotebook(plan.id, "trace"), lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.notes[lang]}`),
        markdown((lang ? "## 1. Chạy ví dụ\n\n" : "## 1. Run the example\n\n") + plan.example(lang)),
        code(plan.worked),
        markdown((lang ? "## 2. Thử với dữ liệu mới\n\n" : "## 2. Run with new inputs\n\n") + plan.task[lang] +
          (solution ? "\n\n" + plan.explanation[lang] : "")),
        code(solution ? plan.solution.code : plan.starter),
      ]);
    }
  }
}

const pythonReadings: Record<string, NotebookReading> = {
  ...basicsReadings,
  ...controlAndFunctionReadings,
  ...dataReadings,
  ...desktopReadings,
  ...guidedReadings,
  ...boundaryBasicsReadings,
  ...boundaryDataReadings,
  ...ledgerWorkedReadings,
  ...foundationsNotebooks,
  ...earlyConceptNotebooks,
};
for (const plan of studioOverviews) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(plan.notebook, lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.concept[lang]}`),
        markdown((lang ? "## 1. Chạy lại hai tình huống\n\n" : "## 1. Reproduce both cases\n\n") + plan.columns[lang]),
        code(plan.worked),
        markdown(
          (lang ? "## 2. Luyện tập và vận dụng\n\n" : "## 2. Practice and transfer\n\n") +
          plan.prompt(lang) + (solution ? "\n\n" + plan.solution(lang) : ""),
        ),
        code(solution ? plan.answer : plan.starter),
      ]);
    }
  }
}
for (const videoId of Object.keys(mediaReview) as (keyof typeof mediaReview)[]) {
  const video = mediaNotebook(videoId);
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(readingNotebook(video.key), lang, solution), [
        markdown(`# ${video.title[lang]}\n\n${video.concept[lang]}`),
        markdown(lang ? "## 1. Chạy ví dụ ban đầu" : "## 1. Run the original example"),
        code(video.worked.code),
        markdown(
          (lang ? "## 2. Sửa ví dụ rồi chạy lại\n\n" : "## 2. Change the example and rerun\n\n") +
          video.prompt[lang] +
          (solution ? "\n\n" + video.answer.description[lang] : ""),
        ),
        code(solution ? video.answer.code : "# TODO\n" + video.worked.code),
      ]);
    }
  }
}
for (const [key, topic] of Object.entries(pythonReadings)) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(readingNotebook(key), lang, solution), [
        markdown(`# ${topic.title[lang]}\n\n${topic.foundation[lang]}`),
        markdown(
          (lang ? "## 1. Chạy ví dụ mẫu\n\n" : "## 1. Run the example\n\n") +
            topic.worked.description[lang].replaceAll(
              "](/course-materials/",
              "](https://learn.tamph.com/course-materials/",
            ),
        ),
        code(topic.worked.code),
        markdown(
          (lang ? "## 2. Thử với đầu vào khác\n\n" : "## 2. Try a different input\n\n") +
            topic.prompt[lang].replaceAll(
              "](/course-materials/",
              "](https://learn.tamph.com/course-materials/",
            ) +
            (solution
              ? "\n\n" + topic.answer.description[lang]
              : lang
                ? "\n\nViết phần thực hành trong ô mã riêng bên dưới."
                : "\n\nUse the separate code cell below for your practice."),
        ),
        code(solution ? topic.answer.code : (topic.starterCode ?? "# TODO")),
      ]);
    }
  }
}
for (const [section, items] of Object.entries(pythonPractice))
  for (const item of items)
    exercise(
      financeCompanion(section, item.topic),
      item.title,
      item.contract,
      item.solution,
      item.cases[0]!,
      undefined,
      pythonPracticePackages(item),
    );
for (const plan of mlLessonNotebooks) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(mlLessonCompanion(plan), lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.concept[lang]}`),
        markdown((lang ? "## 1. Nạp các hàm\n\n" : "## 1. Load the functions\n\n") +
          (lang ? "Chạy các ô theo thứ tự với kernel Python 3." : "Run the cells in order with a Python 3 kernel.")),
        code(plan.setup),
        markdown((lang ? "## 2. Chạy ví dụ mẫu\n\n" : "## 2. Run the worked example\n\n") + plan.workedNote[lang]),
        code(plan.worked.code),
        markdown((lang ? "## 3. Thực hành trên dữ liệu mới\n\n" : "## 3. Practice on new inputs\n\n") + mlNotebookTask(plan, lang) +
          (solution ? "\n\n" + plan.answer[lang] : "")),
        code(solution ? plan.solution.code : plan.starter),
      ]);
    }
  }
}
for (const plan of [...mlAppliedNotebooks, mlArimaOrdersNotebook]) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(mlAppliedCompanion(plan), lang, solution), [
        markdown(`# ${plan.title[lang]}\n\n${plan.intro[lang]}`),
        markdown(mlAppliedSetup(plan, lang)),
        ...(plan.setup ? [
          markdown(lang ? "## 1. Chạy ví dụ" : "## 1. Reproduce the example"),
          code(plan.setup),
        ] : []),
        markdown((lang ? "## Thực hành\n\n" : "## Practice\n\n") + plan.task[lang] +
          (solution ? "\n\n" + plan.answer[lang] : "")),
        code(solution ? plan.solution : plan.starter),
      ]);
    }
  }
}
for (const [key, item] of Object.entries(mlCasework)) {
  exercise(
    mlCompanion(key),
    item.title,
    item.task,
    item.solution,
    item.examples[0]!,
    item.explanation,
  );
  const sample = item.examples[0]!;
  const variation = item.examples[1]!;
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      notebook(companionPath(mlCompanion(key + "-case"), lang, solution), [
        markdown(`# ${item.title[lang]}\n\n${item.task[lang]}`),
        markdown(lang ? "## 1. Chạy ví dụ\n\nMở bằng Jupyter Notebook với kernel Python 3. Không cần cài thêm thư viện." : "## 1. Run the example\n\nOpen in Jupyter Notebook with a Python 3 kernel. No extra packages are required."),
        code(mlFunction(item.solution) + "\n\n" + sampleCode(sample) + "\nresult = solve(data)\nassert result == expected, (result, expected)\nprint(json.dumps(result, ensure_ascii=False))"),
        markdown((lang ? "## 2. Kiểm tra với dữ liệu mới\n\nGọi lại `solve` với `fresh_data`. In kết quả và giải thích một quy tắc làm đầu ra thay đổi." : "## 2. Check with fresh data\n\nCall `solve` again with `fresh_data`. Print the result and explain one rule that changes the output.") + (solution ? "\n\n" + item.explanation[lang] : "")),
        code(`fresh_data = json.loads(${pythonLiteralJson(variation[0])})\n` + (solution
          ? `fresh_result = solve(fresh_data)\nreference = json.loads(${pythonLiteralJson(variation[1])})\nassert fresh_result == reference, (fresh_result, reference)\nprint(json.dumps(fresh_result, ensure_ascii=False))`
          : "# TODO: use fresh_data")),
      ]);
    }
  }
}

const dispatch = JSON.parse(
  readFileSync(
    `apps/web/public${courseFiles}/dispatch-exploration.ipynb`,
    "utf8",
  ),
) as { cells: { cell_type: NotebookCell["cell_type"]; source: string[] }[] };
const dispatchNotes: readonly Text[] = [
  [
    "# Is week 3 an operational improvement?\n\nKeep `dispatch-audit.py` and `dispatch-weeks.csv` beside this notebook. Run Jupyter with the Python 3.12 environment specified in the lesson, restart the kernel, and run in order.",
    "# Tuần 3 có thật sự cải thiện tỷ lệ đúng hẹn?\n\nĐặt `dispatch-audit.py` và `dispatch-weeks.csv` cạnh notebook. Mở Jupyter với môi trường Python 3.12 nêu trong bài, khởi động lại kernel rồi chạy các ô theo thứ tự.",
  ],
  [
    "## Compare both denominators\nCoverage uses all dispatches. The observed on-time rate uses only measured dispatches. Predict the least reliable week before viewing the chart.",
    "## So sánh hai mẫu số\nTỷ lệ có số đo chia cho toàn bộ đơn. Tỷ lệ đúng hẹn quan sát được chỉ chia cho số đơn có số đo. Trước khi xem biểu đồ, dự đoán tuần có số liệu kém tin cậy nhất.",
  ],
  [
    "## Sample from the dispatch manifest\nFor DELTA week 3 at night, draw up to two orders from each group: with and without elapsed hours. Do not use this sample to estimate company-wide performance.",
    "## Lấy mẫu từ danh sách điều phối\nỞ DELTA tuần 3 ca đêm, chọn tối đa hai đơn trong mỗi nhóm: có và chưa có thời gian thực tế. Không dùng mẫu này để suy ra kết quả giao hàng của cả công ty.",
  ],
  [
    "## Your task\nCompare weeks 2 and 3 for DELTA's night shift. Then change the sampling week to 2. Predict each group size, change only the random seed, and identify what can change and what must stay fixed.",
    "## Bài cần làm\nSo sánh tuần 2 và tuần 3 của ca đêm tại DELTA. Sau đó đổi tuần lấy mẫu thành 2. Dự đoán cỡ mẫu từng nhóm, chỉ đổi hạt giống ngẫu nhiên, rồi nêu kết quả nào có thể đổi và kết quả nào phải giữ nguyên.",
  ],
];

for (const lang of [0, 1] as const) {
  let dispatchStep = 0;
  notebook(
    `${courseFiles}/dispatch-exploration-${lang ? "vi" : "en"}.ipynb`,
    dispatch.cells.map((cell) =>
      cell.cell_type === "code"
        ? code(cell.source.join(""))
        : markdown(dispatchNotes[dispatchStep++]![lang]),
    ),
  );
  notebook(
    `/course-materials/practice/financial-software-python/diagnose-kernel-${lang ? "vi" : "en"}.ipynb`,
    [
      markdown(
        `# ${pythonKernelTitle[lang]}\n\n${lang ? "Chạy các ô mã theo thứ tự. Không cần cài pandas để thực hành." : "Run the code cells in order. You do not need pandas installed for this exercise."}`,
      ),
      ...kernelNotes.flatMap((notes, i) => [
        markdown(notes[lang]),
        code(kernelCode[i]!),
      ]),
      markdown(kernelCompare[lang]),
    ],
  );
  for (const item of financeLabPractices) {
    for (const solution of [false, true]) {
      const setup = financeLabSetup(item.setup[lang], lang);
      notebook(companionPath(item.plan, lang, solution), [
        markdown(`# ${item.title[lang]}\n\n${item.flow[lang]}\n\n${setup}\n\n${item.task[lang]}`),
        markdown(lang ? "## 1. Chuẩn bị thư viện và dữ liệu" : "## 1. Prepare the libraries and data"),
        code(item.seed),
        markdown(`## ${lang ? "2. Phân tích và kiểm tra" : "2. Analyze and check"}\n\n${item.checkpoint[lang]}`),
        code(solution ? item.analysis : lang ? "# Viết mã ở đây. Chạy lại ô sau mỗi lần sửa." : "# Write your code here. Rerun this cell after each change."),
        ...(solution ? [markdown(item.expected[lang])] : []),
      ]);
    }
  }
  for (const [key, plan] of Object.entries(rFinanceSections)) {
    const input = plan.cases[0]!.map((n) =>
      Number.isNaN(n) ? "NA_real_" : String(n),
    ).join(", ");
    for (const solution of [false, true]) {
      const note = (s: string) =>
        s
          .split("\n")
          .map((line) => `# ${line}`)
          .join("\n");
      write(
        companionPath(rCompanion(key), lang, solution),
        [
          note(plan.task[lang]),
          note(
            lang
              ? "Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu."
              : "Open this file in RStudio. Run the input, define the function, then compare the sample result.",
          ),
          note(
            plan.columns[lang]
              .map((column, i) => `x[${i + 1}]: ${column}`)
              .join("\n"),
          ),
          `x <- c(${input})`,
          `solve <- function(x) {\n${solution ? plan.solution : lang ? "  # Thay NA bằng kết quả tính từ x.\n  NA_real_" : "  # Replace NA with the calculation from x.\n  NA_real_"}\n}`,
          note(
            lang
              ? `Dòng kết quả mẫu: ${plan.expected[0]}`
              : `Expected sample line: ${plan.expected[0]}`,
          ),
          'cat(round(solve(x), 4), "\\n")',
        ].join("\n\n"),
      );
    }
  }
}
