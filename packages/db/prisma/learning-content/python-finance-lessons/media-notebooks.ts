import { companionLink } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { mediaReview, videoSource } from "./media-review";
import { readingNotebook } from "./notebook-reading";
import { output, py } from "./shared";

type VideoKey = keyof typeof mediaReview;
type Pair = readonly [en: string, vi: string];
type Notes = {
  topic: string;
  title: Pair;
  concept: Pair;
  explanation: Pair;
  feedback?: Pair;
  edit?: readonly [from: string, to: string, result: string];
};

const notes = {
  nykOeWgQcHM: {
    topic: "assignment",
    title: [
      "Track a value after an assignment",
      "Theo dõi giá trị sau phép gán",
    ],
    concept: [
      "An expression computes a value. An assignment evaluates the expression on the right once and stores its result under the name on the left. Changing one of the original inputs does not recompute a value you saved earlier. Before running the example, draw a column for each variable and mark which assignment changes it.",
      "Biểu thức tính ra một giá trị. Khi gán, Python tính vế phải một lần rồi lưu kết quả vào biến ở vế trái. Nếu đổi một đầu vào sau đó, giá trị đã lưu không tự tính lại. Trước khi chạy ví dụ, hãy ghi mỗi biến vào một cột và đánh dấu biến nào đổi sau từng phép gán.",
    ],
    explanation: [
      "After receipt changes to 80, recompute running. The second line now includes the new receipt rather than the old one.",
      "Sau khi receipt đổi thành 80, tính lại running. Lần in thứ hai dùng khoản thu mới thay cho khoản trước.",
    ],
    feedback: [
      "The original assignment stores 120 + 30 = 150 in running. Changing receipt alone does not update running, so the original example prints 150 twice.",
      "Phép gán ban đầu lưu 120 + 30 = 150 vào running. Chỉ đổi receipt không làm running đổi theo, nên mã ban đầu in 150 hai lần.",
    ],
    edit: [
      "receipt = 80\nprint",
      "receipt = 80\nrunning = opening + receipt\nprint",
      "150\n200",
    ],
  },
  vGr1tvjqWs0: {
    topic: "conditionals",
    title: [
      "Trace the branch of a withdrawal rule",
      "Lần theo nhánh của quy tắc rút tiền",
    ],
    concept: [
      "A comparison returns True or False. In an if/else pair Python runs one indented block, not both. The rule here permits a withdrawal equal to the balance, so it uses <=. A denied request does not change the balance. This example assumes the requested amount is positive.",
      "Phép so sánh trả về True hoặc False. Với một cặp if/else, Python chỉ chạy khối thụt lề của một nhánh. Quy tắc này cho rút đúng bằng số dư nên dùng <=. Nếu từ chối, số dư giữ nguyên. Ví dụ giả sử số tiền yêu cầu lớn hơn 0.",
    ],
    explanation: [
      "151 is greater than 150, so the deduction is skipped. The else block sets the status; the final print runs after either branch.",
      "151 lớn hơn 150 nên bỏ qua bước trừ tiền. Nhánh else gán trạng thái từ chối; lệnh in cuối vẫn chạy sau cả hai nhánh.",
    ],
    feedback: [
      "When an if condition is true, its block runs and the corresponding else is skipped. With a request of 150, the balance becomes zero.",
      "Khi điều kiện if đúng, Python chạy khối if và bỏ qua nhánh else tương ứng. Với yêu cầu rút 150, số dư về 0.",
    ],
  },
  iTRBRXOMzeM: {
    topic: "for-loop",
    title: [
      "Follow a running total through a loop",
      "Theo dõi tổng cộng dồn qua từng lượt lặp",
    ],
    concept: [
      "A for loop selects one item per iteration. A running total starts at zero and adds the current item to the value left by the previous iteration. Indentation decides whether a print runs during each iteration or once after the loop. Trace the list from left to right; a negative entry reduces the total.",
      "Ở mỗi lượt, vòng for lấy một phần tử. Tổng cộng dồn bắt đầu bằng 0 rồi cộng phần tử hiện tại vào kết quả của lượt trước. Mức thụt lề cho biết lệnh in nằm trong mỗi lượt hay chỉ chạy một lần sau vòng lặp. Theo dõi danh sách từ trái sang phải; khoản âm làm tổng giảm.",
    ],
    explanation: [
      "An empty list has no item to visit, so the inner print never runs. The outer print runs once and shows the initial zero.",
      "Danh sách rỗng không có phần tử để duyệt nên lệnh in bên trong không chạy. Lệnh in bên ngoài chạy một lần và in giá trị ban đầu là 0.",
    ],
  },
  "0jljZRnHwOI": {
    topic: "branching-and-iteration",
    title: ["Count requests at a threshold", "Đếm yêu cầu tại một ngưỡng"],
    concept: [
      "A loop controls how often a rule is applied; a branch decides what to do with each item. Increment the count only when the comparison succeeds. Counting qualifying requests is different from summing their amounts. Compare the two operators on the one value exactly at the threshold.",
      "Vòng lặp quyết định quy tắc được áp dụng bao nhiêu lần; nhánh quyết định xử lý thế nào với từng phần tử. Chỉ tăng số đếm khi phép so sánh đúng. Đếm số yêu cầu đạt điều kiện không phải là cộng số tiền. Hãy so hai toán tử tại giá trị đúng bằng ngưỡng.",
    ],
    explanation: [
      "Changing the operator includes 80 without changing the decision for 79, 81, or 92.",
      "Đổi toán tử đưa 80 vào số đếm, nhưng không làm thay đổi kết quả xét 79, 81 hoặc 92.",
    ],
  },
  MjbuarJ7SE0: {
    topic: "return-values",
    title: [
      "Return a result the caller can reuse",
      "Trả kết quả để nơi gọi dùng tiếp",
    ],
    concept: [
      "A parameter receives the value supplied by a call. A return statement hands the result back so the caller can assign it or use it in another expression. Printing writes to the output instead. When a function reaches its end without returning a value, the call produces None.",
      "Tham số nhận giá trị được truyền khi gọi hàm. Lệnh return trả kết quả để nơi gọi có thể gán vào biến hoặc dùng trong biểu thức khác. Lệnh print chỉ in ra màn hình. Nếu hàm chạy đến cuối mà không trả giá trị, lời gọi cho kết quả None.",
    ],
    explanation: [
      "The modified fee function prints 10 but assigns None to charged. Subtracting None raises TypeError. The try/except below catches that error so the solution notebook can run all cells; it does not repair the function.",
      "Hàm fee sau khi sửa vẫn in 10, nhưng charged nhận None. Phép trừ với None gây TypeError. Đoạn try/except dưới đây bắt lỗi để notebook lời giải chạy hết các ô, chứ không sửa hàm.",
    ],
    feedback: [
      "The original fee returns 500 × 2 // 100 = 10. The caller prints that value, then prints the balance after subtracting it: 490.",
      "Hàm fee ban đầu trả về 500 × 2 // 100 = 10. Phần mã gọi hàm in số phí trước, rồi in số dư sau khi trừ phí: 490.",
    ],
    edit: [
      "    return amount * 2 // 100\n\ncharged = fee(500)\nprint(charged)\nprint(500 - charged)",
      "    print(amount * 2 // 100)\n\ncharged = fee(500)\nprint(charged)\ntry:\n    print(500 - charged)\nexcept TypeError as error:\n    print(type(error).__name__)",
      "10\nNone\nTypeError",
    ],
  },
  VRbkyEFCqZo: {
    topic: "csv-quoting",
    title: [
      "Read a quoted memo and a zero amount",
      "Đọc ghi chú có dấu phẩy và số tiền bằng 0",
    ],
    concept: [
      "A CSV record has fields separated by commas. A comma inside a quoted field is part of that field, not a separator. DictReader uses the header names and returns field values as strings. Convert the amount only after reading the row. In this example the CSV lives in memory: no download or local data file is required.",
      "Một dòng CSV gồm các trường ngăn cách bằng dấu phẩy. Dấu phẩy trong trường có ngoặc kép thuộc nội dung trường, không dùng để tách cột. DictReader lấy tiêu đề làm tên trường và trả giá trị dưới dạng chuỗi. Chỉ đổi kiểu số tiền sau khi đọc xong dòng. Dữ liệu ở ngay trong ví dụ nên không cần tải tệp.",
    ],
    explanation: [
      "The quotes preserve both commas inside their memo fields. int turns the amount text into a number, including the valid zero in the second row.",
      "Ngoặc kép giữ các dấu phẩy ở đúng trường ghi chú. int đổi chuỗi số tiền thành số, kể cả số 0 hợp lệ ở dòng thứ hai.",
    ],
    edit: [
      'TX-01,"Lunch, client",1500\\n',
      'TX-01,"Lunch, client",1500\\nTX-02,"Fee, June",0\\n',
      "Lunch, client 1500\nFee, June 0",
    ],
  },
  "9H6muyZjms0": {
    topic: "exceptions",
    title: [
      "Distinguish a rejected row from a valid zero",
      "Phân biệt dòng bị loại với số 0 hợp lệ",
    ],
    concept: [
      "Use an exception handler when a conversion can fail. Here int raises ValueError for invalid text, and the handler counts that row as rejected. Keep a separate count so a bad row cannot look like a valid zero. A regression check should test both the net amount and how many rows were rejected.",
      "Dùng khối xử lý ngoại lệ khi phép đổi kiểu có thể thất bại. Ở đây, int báo ValueError nếu chuỗi không biểu diễn được số nguyên; khối xử lý sẽ đếm dòng đó là bị loại. Giữ số đếm riêng để không nhầm dòng lỗi với số 0 hợp lệ. Khi kiểm thử lại sau khi sửa mã, đối chiếu cả tổng ròng lẫn số dòng bị loại.",
    ],
    explanation: [
      "Both inputs leave the net at 150, but only the text bad is rejected. Checking just the amount would miss the difference.",
      "Trong cả hai trường hợp tổng ròng vẫn là 150, nhưng chỉ chuỗi bad làm dòng bị loại. Nếu chỉ kiểm tổng tiền sẽ bỏ sót khác biệt.",
    ],
  },
} as const satisfies Record<VideoKey, Notes>;

export function mediaNotebook(key: VideoKey) {
  const detail: Notes = notes[key];
  const plan = mediaReview[key];
  const edit =
    detail.edit ??
    ("alternate" in plan
      ? ([
          plan.alternate.from,
          plan.alternate.to,
          plan.alternate.output,
        ] as const)
      : undefined);
  if (!edit || !plan.code.includes(edit[0]))
    throw new Error("Missing video example edit: " + key);
  const [from, to, result] = edit;
  return {
    key: "video-" + detail.topic,
    title: detail.title,
    concept: detail.concept,
    prompt: plan.task,
    worked: { code: plan.code, result: plan.output },
    answer: {
      description: detail.explanation,
      code: plan.code.replace(from, to),
      result,
    },
  };
}

export function videoCheckExplanation(key: VideoKey) {
  const detail: Notes = notes[key];
  const [explanation, explanationVi] = detail.feedback ?? detail.explanation;
  return { explanation, explanationVi };
}

export function videoNotebookBody(key: VideoKey, lang: 0 | 1) {
  const video = mediaNotebook(key);
  const plan = readingNotebook(video.key);
  const practice = (locale: 0 | 1) =>
    video.prompt[locale] + "\n\n" + companionLink(plan, locale);
  const solution = (locale: 0 | 1) =>
    [
      video.answer.description[locale],
      py(video.answer.code).trim(),
      output(video.answer.result).trim(),
      companionLink(plan, locale, true),
    ].join("\n\n");
  return [
    videoSource(key, lang),
    mediaReview[key].topic[lang],
    lang ? "## Ghi chú học tập" : "## Study notes",
    lang
      ? "Phần dưới đây tóm tắt kiến thức để làm bài thực hành, không phải bản dịch lời thoại."
      : "These notes recap the concepts used in the practice. The Transcript section links to the original English transcript.",
    video.concept[lang],
    lang ? "## Ví dụ để chạy thử" : "## Example to run",
    py(video.worked.code).trim(),
    independentPractice(
      [
        [practice(0), practice(1)],
        [solution(0), solution(1)],
      ],
      lang,
    ),
  ].join("\n\n");
}
