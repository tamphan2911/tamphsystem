import { py } from "./shared";

type Text = readonly [string, string];
type VideoPlan = {
  topic: Text;
  task: Text;
  code: string;
  output: string;
  alternate?: { from: string; to: string; output: string };
  transcript?: {
    file: string;
    prompt: Text;
    choices: readonly [Text, Text, Text];
    correct: number;
  };
};

const mit =
  "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/";

export const mediaReview = {
  nykOeWgQcHM: {
    topic: [
      "Find the distinction between an expression and assignment. Apply it to two amounts in the branch ledger.",
      "Tìm phần phân biệt biểu thức với phép gán. Áp dụng vào hai khoản trong sổ giao dịch.",
    ],
    task: [
      "Predict both printed values. Run the code, then update `running` before the second print so it reflects the latest receipt.",
      "Dự đoán hai giá trị được in. Chạy mã, sau đó cập nhật `running` trước lần in thứ hai để nó phản ánh khoản thu mới nhất.",
    ],
    code: "opening = 120\nreceipt = 30\nrunning = opening + receipt\nprint(running)\nreceipt = 80\nprint(running)",
    output: "150\n150",
    transcript: {
      file: "904de062253d2fad3064ab5ca917883d_nykOeWgQcHM.pdf",
      prompt: [
        "Run the original example. What two values does it print before you add the update?",
        "Chạy ví dụ ban đầu. Mã in hai giá trị nào trước khi bạn thêm bước cập nhật?",
      ],
      choices: [
        ["150, then 200", "150 rồi 200"],
        ["150, then 150", "150 rồi 150"],
        ["120, then 200", "120 rồi 200"],
      ],
      correct: 1,
    },
  },
  vGr1tvjqWs0: {
    topic: [
      "Focus on the difference between one if/else chain and two independent conditions. The source page has a transcript and code.",
      "Tập trung vào sự khác nhau giữa một cặp `if`/`else` và hai điều kiện kiểm tra riêng. Trang nguồn có lời thoại và mã ví dụ.",
    ],
    task: [
      "Trace the branch before you run the example. Then change the request to 151 and explain why the balance is no longer updated.",
      "Lần theo nhánh sẽ chạy trước khi thử. Sau đó đổi số tiền rút thành 151 và giải thích vì sao số dư không còn bị trừ.",
    ],
    code: 'available = 150\nrequest = 150\nif request <= available:\n    status = "approved"\n    available -= request\nelse:\n    status = "declined"\nprint(status, available)',
    output: "approved 0",
    alternate: {
      from: "request = 150",
      to: "request = 151",
      output: "declined 150",
    },
  },
  iTRBRXOMzeM: {
    topic: [
      "Follow the variable that changes on each loop pass. The source page has a transcript and example code.",
      "Theo dõi biến thay đổi qua mỗi lượt lặp. Trang nguồn có lời thoại và mã ví dụ.",
    ],
    task: [
      "Run the loop and record the three intermediate totals. Then replace the list with `[]`. The print outside the loop still runs, even when its body runs zero times.",
      "Chạy vòng lặp rồi ghi ba tổng trung gian. Sau đó đổi danh sách thành `[]`. Lệnh in bên ngoài vẫn chạy dù thân vòng lặp không chạy lần nào.",
    ],
    code: "changes = [10, -3, 2]\ntotal = 0\nfor change in changes:\n    total += change\n    print(total)\nprint(total)",
    output: "10\n7\n9\n9",
    alternate: { from: "[10, -3, 2]", to: "[]", output: "0" },
  },
  "0jljZRnHwOI": {
    topic: [
      "Watch the branching example, then find how iteration visits each element. The worked case below combines both skills.",
      "Xem ví dụ rẽ nhánh rồi theo dõi cách vòng lặp đi qua từng phần tử. Bài dưới đây dùng cả hai kỹ năng.",
    ],
    task: [
      "Run the program as written. Change `>` to `>=` and compare the result. Name the one amount that explains the difference.",
      "Chạy mã như đã viết. Đổi `>` thành `>=` rồi so kết quả. Chỉ ra khoản tiền làm thay đổi số đếm.",
    ],
    code: "count = 0\nfor request in [79, 80, 81, 92]:\n    if request > 80:\n        count += 1\nprint(count)",
    output: "2",
    alternate: { from: "request > 80", to: "request >= 80", output: "3" },
    transcript: {
      file: "d733a4c1bffb18f632d314f93db7cf96_0jljZRnHwOI.pdf",
      prompt: [
        "What is the count with `>` and with `>=`, in that order?",
        "Với `>` rồi `>=`, số đếm lần lượt là bao nhiêu?",
      ],
      choices: [
        ["2, then 2", "2 rồi 2"],
        ["3, then 2", "3 rồi 2"],
        ["2, then 3", "2 rồi 3"],
      ],
      correct: 2,
    },
  },
  MjbuarJ7SE0: {
    topic: [
      "Find where a function passes a result back to its caller. The ledger example uses that return value in a second calculation.",
      "Tìm đoạn hàm trả kết quả về chỗ gọi. Ví dụ sổ giao dịch dùng tiếp giá trị trả về trong một phép tính khác.",
    ],
    task: [
      "Run the original program. Then replace `return` with `print` inside the function. Explain why a number can still appear but the last line now fails.",
      "Chạy chương trình ban đầu. Sau đó đổi `return` thành `print` bên trong hàm. Giải thích vì sao vẫn có số xuất hiện nhưng dòng cuối bị lỗi.",
    ],
    code: "def fee(amount):\n    return amount * 2 // 100\n\ncharged = fee(500)\nprint(charged)\nprint(500 - charged)",
    output: "10\n490",
    transcript: {
      file: "2cd211c4c7f47153bbc413099ae2d2e1_MjbuarJ7SE0.pdf",
      prompt: [
        "Which result comes from the original program?",
        "Chương trình ban đầu in kết quả nào?",
      ],
      choices: [
        ["10, then 490", "10 rồi 490"],
        ["490, then 10", "490 rồi 10"],
        ["10, then None", "10 rồi None"],
      ],
      correct: 0,
    },
  },
  VRbkyEFCqZo: {
    topic: [
      "Focus on how the reader respects quoting and how the writer creates separate fields. The source page has a transcript.",
      "Chú ý cách trình đọc xử lý dấu ngoặc kép và cách trình ghi tạo các trường riêng. Trang nguồn có lời thoại.",
    ],
    task: [
      "Run the reader. Add a second record with memo `Fee, June` and amount `0`. Make sure the memo stays one value and the zero stays in its own column.",
      "Chạy trình đọc. Thêm dòng thứ hai có ghi chú `Fee, June` và số tiền `0`. Kiểm tra ghi chú vẫn là một giá trị và số 0 vẫn nằm đúng cột.",
    ],
    code: 'import csv\nfrom io import StringIO\n\nsource = StringIO(\'id,memo,amount\\nTX-01,"Lunch, client",1500\\n\')\nfor row in csv.DictReader(source):\n    print(row["memo"], int(row["amount"]))',
    output: "Lunch, client 1500",
  },
  "9H6muyZjms0": {
    topic: [
      "Find the distinction between testing an expected result and handling an exception. Apply both to a batch import.",
      "Tìm phần phân biệt kiểm thử kết quả dự kiến với xử lý ngoại lệ. Áp dụng cả hai khi đọc một lô giao dịch.",
    ],
    task: [
      "Run the import, then replace `bad` with `0`. Compare the net amount and the rejected count. Equal totals do not imply that the same rows passed validation.",
      "Chạy mã rồi đổi `bad` thành `0`. So tổng ròng và số dòng bị loại. Tổng bằng nhau không có nghĩa là các dòng hợp lệ giống nhau.",
    ],
    code: 'net, rejected = 0, 0\nfor raw in ["200", "bad", "-50"]:\n    try:\n        net += int(raw)\n    except ValueError:\n        rejected += 1\nprint(net, rejected)',
    output: "150 1",
    alternate: { from: '"bad"', to: '"0"', output: "150 0" },
    transcript: {
      file: "ae537b871f1e6487a2ac5c0108a5bb9c_9H6muyZjms0.pdf",
      prompt: [
        "After changing `bad` to `0`, which output should a regression test expect?",
        "Sau khi đổi `bad` thành `0`, kiểm thử nên chờ kết quả nào?",
      ],
      choices: [
        ["150 1", "150 1"],
        ["150 0", "150 0"],
        ["200 0", "200 0"],
      ],
      correct: 1,
    },
  },
} as const satisfies Record<string, VideoPlan>;

const harvardPages = {
  vGr1tvjqWs0: "conditionals",
  iTRBRXOMzeM: "for_loops",
  VRbkyEFCqZo: "reading_and_writing_csvs",
} as const;

export function videoSource(key: keyof typeof mediaReview, lang: 0 | 1) {
  const harvard = harvardPages[key as keyof typeof harvardPages];
  return harvard
    ? `[${lang ? "Trang bài giảng Harvard CS50P (tiếng Anh)" : "Harvard CS50P source (English)"}](https://cs50.harvard.edu/python/shorts/${harvard}/)`
    : `[${lang ? "Video gốc của MIT OpenCourseWare (tiếng Anh)" : "MIT OpenCourseWare video (English)"}](https://www.youtube.com/watch?v=${key})`;
}

export function reviewVideo(key: keyof typeof mediaReview) {
  const plan: VideoPlan = mediaReview[key];
  const body = (lang: 0 | 1) =>
    [
      videoSource(key, lang),
      plan.topic[lang],
      lang
        ? "## Chạy ví dụ sau khi xem hoặc đọc lời thoại"
        : "## Run the example after watching or reading",
      plan.task[lang],
      py(plan.code).trim(),
    ].join("\n\n");
  const transcript = plan.transcript;
  const assigned = transcript && {
    transcriptUrl: mit + transcript.file,
    completionCheck: {
      prompt: transcript.prompt[0],
      promptVi: transcript.prompt[1],
      options: transcript.choices.map((choice) => choice[0]),
      optionsVi: transcript.choices.map((choice) => choice[1]),
      correct: transcript.correct,
    },
  };
  return { content: body(0), contentVi: body(1), ...(assigned || {}) };
}
