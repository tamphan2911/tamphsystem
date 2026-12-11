import { ledgerCases, type LedgerKey } from "./remaster-cases";

export type LedgerTrial = readonly [input: unknown, expected: unknown];

const csvSample =
  'note,account,amount\n"Transfer, morning",0007,420\nMissing,0007,\nRefund,0011,-120';

// Separate from ledgerCases: older timed-bank IDs and migrations depend on the original copy.
export const ledgerContractRevisions = {
  strings: {
    contract: [
      "Receive a string with a branch and an ID separated by a single hyphen. Trim whitespace around both fields. Convert the branch to uppercase. Keep every character of the trimmed ID as written, including leading zeros and letter case. Join the two fields with one hyphen.",
      "Nhận một chuỗi gồm mã chi nhánh và mã giao dịch, ngăn cách bằng một dấu gạch ngang. Bỏ khoảng trắng ở hai đầu từng phần. Viết hoa mã chi nhánh; giữ nguyên mã giao dịch sau khi bỏ khoảng trắng, kể cả số 0 ở đầu và chữ hoa hay chữ thường. Ghép hai phần bằng một dấu gạch ngang.",
    ],
    cases: [
      ledgerCases.strings.cases[0]!,
      ledgerCases.strings.cases[1]!,
      [" DN-458 ", "DN-458"],
      [" q2 - 00aB ", "Q2-00aB"],
      ["ct - bX05", "CT-bX05"],
    ] satisfies readonly LedgerTrial[],
  },
  files: {
    contract: [
      "Receive well-formed CSV text with columns account, amount, and note in any order. Read each amount by its column name. A nonblank amount is a signed integer in whole VND; skip blank amounts and accept a recorded zero. Sum all known amounts, including separate rows with the same account or amount. A quoted note may contain commas or a line break. Return zero if there are no known amounts.",
      "Nhận nội dung CSV đúng định dạng với ba cột account, amount và note. Thứ tự cột có thể thay đổi. Đọc số tiền theo tên cột amount. Số tiền đã ghi là số nguyên có dấu, tính bằng đồng; bỏ qua ô trống và chấp nhận giá trị 0. Cộng mọi khoản đã biết, kể cả các dòng riêng có cùng tài khoản hoặc cùng số tiền. Ghi chú trong ngoặc kép có thể chứa dấu phẩy hoặc xuống dòng. Nếu không có khoản nào đã ghi, trả về 0.",
    ],
    cases: [
      [csvSample, 300],
      ledgerCases.files.cases[1]!,
      ledgerCases.files.cases[2]!,
      [
        'amount,note,account\n-73,"first line\nsecond line",A\n-25,Debit,A',
        -98,
      ],
      ledgerCases.files.cases[4]!,
    ] satisfies readonly LedgerTrial[],
  },
} as const;

export function currentLedgerCase(key: LedgerKey) {
  const plan = ledgerCases[key];
  const revision =
    key === "strings" || key === "files"
      ? ledgerContractRevisions[key]
      : undefined;
  return {
    ...plan,
    contract: revision?.contract ?? plan.contract,
    cases: (revision?.cases ?? plan.cases) as readonly LedgerTrial[],
  };
}
