import { independentPractice } from "../reading-structure";
import { materials, output, py } from "./shared";

export const ledgerSample = `${materials}/sample-ledger.csv`;
export const ledgerExport = `${materials}/branch-ledger-reconciliation.csv`;

export const reconcileCode = `import csv
import re


def reconcile(path):
    retained, rejected = {}, []
    columns = {"id", "memo", "amount_cents"}
    with open(path, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        headers = reader.fieldnames or []
        if len(headers) != len(columns) or set(headers) != columns:
            raise ValueError("Expected id, memo and amount_cents columns")

        for row in reader:
            line = reader.line_num
            if None in row or any(value is None for value in row.values()):
                rejected.append((line, "wrong column count"))
                continue
            transaction = row["id"].strip()
            text = row["amount_cents"].strip()
            if not transaction:
                rejected.append((line, "missing ID"))
            elif re.fullmatch(r"[+-]?[0-9]+", text) is None:
                rejected.append((line, "invalid amount"))
            elif transaction in retained:
                rejected.append((line, "duplicate ID"))
            else:
                retained[transaction] = int(text)

    credits = sum(amount for amount in retained.values() if amount > 0)
    debits = -sum(amount for amount in retained.values() if amount < 0)
    return len(retained), credits, debits, credits - debits, rejected`;

export const reconcileRunner = (
  name: string,
) => `count, credits, debits, net, rejected = reconcile(${JSON.stringify(name)})${
  name === "branch-ledger-reconciliation.csv"
    ? `
assert count == 7 and net == 23050
assert (6, "duplicate ID") in rejected`
    : ""
}
print("posted credits debits net")
print(count, credits, debits, net)
for line, reason in rejected:
    print(line, reason)`;

export const cleanSummary = "posted credits debits net\n5 15500 5350 10150";
export const reviewedSummary =
  "posted credits debits net\n7 27800 4750 23050\n4 invalid amount\n6 duplicate ID\n7 invalid amount\n9 missing ID\n13 wrong column count\n14 wrong column count\n15 invalid amount\n16 invalid amount";

type Text = readonly [string, string];
const text = (en: string, vi: string): Text => [en, vi];
const reference = (name: string, expected: string) =>
  py(reconcileRunner(name)) + output(expected);
const instructions = text(
  "Run this chapter in local Python or a notebook. Put the CSV beside the script (or upload it to the notebook) and check the working directory if Python cannot find it. All amounts here are integer cents of a fictional currency. IDs are text, so their leading zeros matter.",
  "Chạy bài này bằng Python trên máy hoặc trong notebook. Đặt CSV cạnh tệp mã (hoặc tải CSV lên notebook); nếu Python báo không thấy tệp, hãy kiểm tra thư mục làm việc. Mọi khoản tiền trong bài tính bằng đơn vị xu nguyên của một đồng tiền giả lập. Mã giao dịch là chuỗi, nên các số 0 ở đầu mã vẫn có ý nghĩa.",
);

const baselineTask = text(
  `Download [the clean branch ledger](${ledgerSample}). First read its header and the record whose memo contains a comma. Verify the amount and the number of fields using \`csv.DictReader\`. Then run the reconciliation function below. Keep the debit total as a positive magnitude and subtract it once to obtain net cash flow.`,
  `Tải [sổ giao dịch sạch của chi nhánh](${ledgerSample}). Đọc tiêu đề và dòng có dấu phẩy trong ghi chú. Dùng \`csv.DictReader\` kiểm tra số tiền và số cột. Sau đó chạy hàm đối chiếu bên dưới. Báo tổng tiền chi dưới dạng số dương, rồi trừ tổng đó đúng một lần để tính dòng tiền ròng.`,
);

const boundaryTask = text(
  `Download [the branch export with rejected rows](${ledgerExport}). Reuse the reconciliation function from the previous lesson. First compute the posted count, credits, debits, and net. Then explain which duplicate gets dropped, why the corrected TX-005 is accepted, and why the two identical positive amounts are both posted. Add assertions for the accepted count, net, and at least one rejection by its line number.`,
  `Tải [bản xuất có các dòng cần loại](${ledgerExport}). Dùng lại hàm đối chiếu ở bài trước. Tính số giao dịch được ghi sổ, tổng thu, tổng chi và dòng tiền ròng. Giải thích dòng trùng nào bị loại, vì sao chấp nhận dòng sửa của TX-005 và vì sao hai giao dịch cùng số tiền dương vẫn được ghi sổ. Thêm lệnh \`assert\` kiểm tra số giao dịch, dòng tiền ròng và ít nhất một dòng bị loại theo số dòng trong tệp.`,
);

const boundaryAnswer = text(
  "The repeated TX-002 is rejected after the first valid record. TX-005 was invalid the first time, so its corrected amount can be accepted. TX-006 and TX-008 are separate transactions with equal amounts. A recorded zero is valid and counts as a posted row, while pending confirmation does not. Report the eight rejected rows separately; do not fill them with zero or silently drop them. The printed lines are physical CSV lines from the parser; a quoted field spanning multiple lines would report its ending line.",
  "Dòng lặp TX-002 bị loại vì đã có bản ghi hợp lệ trước đó. TX-005 lỗi ở lần đầu nên dòng đã sửa vẫn được nhận. TX-006 và TX-008 là hai giao dịch khác nhau dù cùng số tiền. Số 0 đã ghi là hợp lệ và được tính vào số dòng, còn ô chưa xác nhận thì không. Báo riêng tám dòng bị loại, không tự gán 0 hay bỏ mà không ghi nhận. Số dòng là vị trí trong tệp; nếu một ô có ngoặc kép trải qua nhiều dòng thì số báo ra là dòng kết thúc của ô đó.",
);

const procedure = text(
  "Separate file errors from row errors. Missing or duplicate headers mean stop and inspect the entire file. Reject rows with too few or too many fields before validating values: `DictReader` uses a `None` key for an extra field and a `None` value for a missing field by default. Trim the ID but do not convert it to an integer. Accept digits with an optional `+` or `-`, not decimal points or separators. A later row is a duplicate only if an earlier valid row with the same ID was already posted. Different IDs with the same amount are not duplicates.",
  "Tách lỗi cấu trúc tệp với lỗi từng dòng. Thiếu hoặc trùng tiêu đề cột thì dừng để kiểm tra cả tệp. Loại dòng thiếu hoặc thừa cột trước khi xét giá trị: theo mặc định, `DictReader` dùng khóa `None` cho phần thừa và giá trị `None` cho ô thiếu vì dòng quá ngắn. Bỏ khoảng trắng quanh mã nhưng đừng đổi mã thành số nguyên. Số tiền chỉ nhận chữ số với dấu `+` hoặc `-` ở đầu nếu có; không nhận phần thập phân hay dấu phân cách. Một dòng sau chỉ là dòng trùng nếu đã ghi sổ một dòng hợp lệ có cùng mã. Hai mã khác nhau mà cùng số tiền không phải trùng.",
);

function check(
  prompt: Text,
  correct: Text,
  distractors: readonly [Text, Text],
  why: Text,
) {
  return {
    prompt: prompt[0],
    promptVi: prompt[1],
    correct: 1,
    options: [distractors[0][0], correct[0], distractors[1][0]],
    optionsVi: [distractors[0][1], correct[1], distractors[1][1]],
    explanation: why[0],
    explanationVi: why[1],
  };
}

export function beginnerReconciliationUpdates() {
  const body = (lang: 0 | 1, transfer: boolean) =>
    transfer
      ? [
          lang
            ? "## Đối chiếu bản xuất chưa sạch"
            : "## Reconcile an unclean export",
          instructions[lang],
          independentPractice(
            [
              boundaryTask,
              text(
                `${boundaryAnswer[0]}\n\n${reference("branch-ledger-reconciliation.csv", reviewedSummary)}`,
                `${boundaryAnswer[1]}\n\n${reference("branch-ledger-reconciliation.csv", reviewedSummary)}`,
              ),
            ],
            lang,
          ),
        ].join("\n\n")
      : [
          lang ? "## Tệp, cột và đơn vị" : "## File, columns, and units",
          instructions[lang],
          baselineTask[lang],
          lang ? "## Quy tắc ghi sổ" : "## Posting rules",
          procedure[lang],
          py(reconcileCode),
          independentPractice(
            [
              text(
                "Run the function on the clean ledger and explain why the comma in the lunch memo does not add a column.",
                "Chạy hàm với sổ sạch. Giải thích vì sao dấu phẩy trong ghi chú bữa trưa không tạo thêm cột.",
              ),
              text(
                reference("sample-ledger.csv", cleanSummary),
                reference("sample-ledger.csv", cleanSummary),
              ),
            ],
            lang,
          ),
        ].join("\n\n");
  return [
    {
      id: "python-finance-files-guided-trace",
      title: "Trace the clean ledger from CSV to totals",
      titleVi: "Đọc tệp CSV và đối chiếu tổng thu chi",
      content: body(0, false),
      contentVi: body(1, false),
      estimatedMinutes: 18,
      completionCheck: check(
        text(
          'A memo appears in the CSV as `"Lunch, client"`. What should `DictReader` produce for that field?',
          'Ghi chú nằm trong CSV dưới dạng `"Lunch, client"`. `DictReader` phải trả giá trị nào cho cột đó?',
        ),
        text(
          "One value, `Lunch, client`, with the amount still in `amount_cents`.",
          "Một giá trị `Lunch, client`; số tiền vẫn nằm trong cột `amount_cents`.",
        ),
        [
          text(
            "Two values, `Lunch` and `client`, in successive fields.",
            "Hai giá trị `Lunch` và `client` ở hai cột liên tiếp.",
          ),
          text(
            "No value: a comma inside quotes makes a field invalid.",
            "Không có giá trị: dấu phẩy trong ngoặc kép làm trường dữ liệu không hợp lệ.",
          ),
        ],
        text(
          "The surrounding quotes keep the comma inside the memo. The parser removes the quotes and keeps the amount in the named amount field.",
          "Ngoặc kép giữ dấu phẩy bên trong ghi chú. Trình đọc bỏ dấu ngoặc bao ngoài nhưng vẫn đặt số tiền vào đúng cột.",
        ),
      ),
    },
    {
      id: "python-finance-files-boundary-review",
      title: "Reconcile a branch export with rejected rows",
      titleVi: "Đối chiếu bản xuất có giao dịch bị loại",
      content: body(0, true),
      contentVi: body(1, true),
      estimatedMinutes: 23,
      completionCheck: check(
        text(
          "How does the reconciliation handle the two TX-005 rows?",
          "Xử lý hai dòng TX-005 thế nào?",
        ),
        text(
          "Reject the first amount and accept its later valid correction.",
          "Loại số tiền lỗi ở dòng đầu và ghi nhận dòng đã sửa hợp lệ.",
        ),
        [
          text(
            "Drop both because this ID occurs twice.",
            "Loại cả hai vì mã xuất hiện hai lần.",
          ),
          text(
            "Post the first as a zero and reject the correction.",
            "Ghi dòng đầu là 0 rồi loại dòng sửa.",
          ),
        ],
        boundaryAnswer,
      ),
    },
  ];
}
