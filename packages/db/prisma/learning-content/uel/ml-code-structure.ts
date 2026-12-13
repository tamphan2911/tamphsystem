import { node, p, type FigureText, type ReadingFigure } from "../lesson-figures/model";

const flows = {
  learning: [
    p("Read score dates and outcome dates", "Đọc ngày chấm điểm và ngày biết kết quả"),
    p("Check which outcomes were known by the cutoff", "Kiểm tra kết quả nào đã có trước hoặc đúng ngày chốt"),
    p("Return training and held-out IDs in order", "Trả mã hồ sơ huấn luyện và kiểm tra theo thứ tự ban đầu"),
  ],
  linear: [
    p("Read the inputs and observed outcomes", "Đọc đầu vào và giá trị quan sát"),
    p("Form the predictions using the fitted line", "Dùng đường hồi quy để tính giá trị dự báo"),
    p("Return predicted recoveries in the original units", "Trả số tiền thu hồi dự báo theo đơn vị gốc"),
  ],
  logistic: [
    p("Compute a score from the supplied input", "Tính điểm từ đầu vào đã cho"),
    p("Apply the sigmoid to obtain a probability", "Dùng hàm sigmoid để đổi điểm thành xác suất"),
    p("Apply the cutoff to decide whether to review", "So với ngưỡng để quyết định có rà soát không"),
  ],
  neighbors: [
    p("Read training rows and one query", "Đọc dữ liệu huấn luyện và hồ sơ cần dự báo"),
    p("Calculate distances and select nearest eligible rows", "Tính khoảng cách rồi chọn các dòng gần nhất đủ điều kiện"),
    p("Use the selected labels for the prediction", "Dự báo từ nhãn của các dòng đã chọn"),
  ],
  bayes: [
    p("Read the prior and class-specific evidence", "Đọc xác suất tiên nghiệm và dữ kiện theo từng lớp"),
    p("Compute each unnormalized class weight", "Tính trọng số chưa chuẩn hóa của từng lớp"),
    p("Choose the class with the larger score; use 0 for a tie", "Chọn lớp có điểm lớn hơn; nếu hòa thì chọn 0"),
  ],
  svm: [
    p("Read decision scores and true labels", "Đọc điểm quyết định và nhãn thật"),
    p("Combine scores and labels into signed margins", "Kết hợp điểm với nhãn để tính biên có dấu"),
    p("Count classification errors and margin violations separately", "Đếm riêng số lỗi phân loại và số trường hợp vi phạm biên"),
  ],
  trees: [
    p("List the candidate split thresholds", "Liệt kê các ngưỡng chia ứng viên"),
    p("Split rows and size-weight the child impurities", "Chia các dòng rồi tính độ hỗn tạp có trọng số theo cỡ mỗi nhóm"),
    p("Compare the candidate scores on the same rows", "So sánh các ngưỡng trên cùng tập dữ liệu"),
  ],
  ensembles: [
    p("Read the sampled row IDs and each tree's vote", "Đọc mã dòng đã lấy mẫu và phiếu dự báo của từng cây"),
    p("Use only trees that omitted the target row", "Chỉ dùng cây không lấy dòng cần dự báo vào mẫu"),
    p("Aggregate eligible votes; do not invent missing votes", "Gộp các phiếu hợp lệ, không tự điền phiếu còn thiếu"),
  ],
  synthesis: [
    p("Train models on the first cohort only", "Chỉ huấn luyện mô hình trên nhóm dữ liệu đầu"),
    p("Choose model and threshold using validation scores", "Dùng tập xác thực để chọn mô hình và ngưỡng"),
    p("Freeze the rule before the separate final evaluation", "Chốt quy tắc trước khi đánh giá trên tập cuối riêng biệt"),
  ],
} satisfies Record<string, readonly FigureText[]>;

const prefix = "ml-code-structure-";
export const mlCodeStructures = Object.fromEntries(
  Object.entries(flows).map(([key, steps]): [string, ReadingFigure] => [
    prefix + key, {
      kind: "flow",
      title: p("How the code is organized", "Cách tổ chức mã"),
      caption: key === "synthesis"
        ? p("The final cohort is for evaluation only, not model or threshold selection.", "Tập cuối chỉ dùng để đánh giá, không dùng để chọn mô hình hay ngưỡng.")
        : p("The notebook follows this sequence; the last cell checks or displays the result.", "Các ô trong notebook chạy theo trình tự này; ô cuối kiểm tra hoặc hiển thị kết quả."),
      steps: steps.map((step, i) => node(
        [p("Input", "Đầu vào"), p("Process", "Xử lý"), p("Output", "Kết quả")][i]!, step,
      )),
      inline: true,
      target: { suffix: key + "-code" },
    },
  ]),
);

export function withMlCodeStructure(key: string, body: string) {
  const figure = prefix + key;
  return Object.hasOwn(mlCodeStructures, figure) ? "::reading-figure " + figure + "\n\n" + body : body;
}
