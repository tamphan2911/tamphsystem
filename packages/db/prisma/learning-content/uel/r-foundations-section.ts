import { bilingual } from "../economics-sessions";
import { rFoundationsCalculations } from "./r-foundations-calculations";
import { rFoundationsData } from "./r-foundations-data";
import { rFoundationsReadings } from "./r-foundations-readings";
import {
  cashCheck,
  codingInstructions,
  dailyCheck,
  importCheck,
  modelCheck,
} from "./r-foundations-coding";
import { rFoundationsWorkshops } from "./r-foundations-workshops";
import type { Text } from "./types";

export const rFoundationsReview: Text = [
  "You have prepared Riverbank's savings reconciliation and deposit report. This timed review checks whether you can carry those same methods into new inputs. Review how your earlier R scripts separated interest from fees, preserved account IDs, kept track of missing values, and used a normal model to check a growth threshold.\n\n## Prepare before you start\n\n1. Rerun the account and fee examples with changed inputs. Check which results should stay the same.\n2. Revisit the CSV and plot exercises. Make sure you can explain how a confirmed zero differs from a missing value.\n3. Run both probability functions with the same model parameters. Confirm that a threshold and a probability answer different questions.\n\nThe review records your responses in the timed question form. Use R for numerical work before entering the requested result.",
  "Bài ôn dùng tình huống Riverbank với số liệu mới. Bạn sẽ áp dụng lại cách tính số dư sau phí, đọc bảng số dư và kiểm tra những chỗ chưa có dữ liệu.\n\n## Trước khi làm bài\n\n1. Chạy lại ví dụ tính số dư. Thử đổi riêng mức phí và xem vì sao tiền lãi không đổi.\n2. Ôn cách đọc mã tài khoản có số 0 đứng đầu. Thử thay `NA` bằng một giá trị 0 đã được xác nhận và xem thống kê thay đổi thế nào.\n3. Dùng `qnorm()` để tìm ngưỡng, rồi dùng `pnorm()` kiểm tra lại xác suất với cùng tham số.\n\nBài ôn có giới hạn thời gian. Với câu hỏi tính toán, hãy chạy R trước rồi nhập kết quả theo yêu cầu của đề.",
];

export const rFoundationsReviewTitleVi = "Ôn tập Nền tảng R";

const readingPlans = {
  "objects-concept": {
    reading: rFoundationsReadings["objects-concept"],
    check: cashCheck(120, 5, 3, "interest"),
  },
  "uel-finance-r-r-basics-reading": {
    reading: rFoundationsCalculations["uel-finance-r-r-basics-reading"],
    check: cashCheck(200, 4, 10),
  },
  "import-concept": {
    reading: rFoundationsData["import-concept"],
    check: importCheck(["0007,250", "0012,104", "0045,NA"], "id", "0007"),
  },
  "probability-concept": {
    reading: rFoundationsData["probability-concept"],
    check: modelCheck(-1, "probability", "0.2266"),
  },
  "r-basics-r-trace": {
    reading: rFoundationsCalculations["r-basics-r-trace"],
    check: cashCheck(100, 6, 5),
  },
  "first-plots-concept": {
    reading: rFoundationsData["first-plots-concept"],
    check: dailyCheck("126, 82, NA", "mean", "104"),
  },
};

const titlesVi: Record<
  keyof typeof readingPlans | keyof typeof rFoundationsWorkshops,
  string
> = {
  "objects-concept": "Gán và so sánh giá trị trong R",
  "objects-worked": "Ví dụ: Tính lãi và số dư cuối kỳ",
  "objects-practice": "Thực hành: Số dư tăng hay giảm sau phí?",
  "uel-finance-r-r-basics-reading": "Tính số dư cuối kỳ sau phí",
  "uel-finance-r-r-basics-lab": "So sánh hai mức phí",
  "import-concept": "Đọc bảng số dư từ tệp CSV",
  "import-worked": "Ví dụ: Đọc CSV và giữ nguyên mã tài khoản",
  "import-practice": "Thực hành: Tổng hợp số dư và đếm giá trị thiếu",
  "probability-concept": "Xác suất và phân vị của phân phối chuẩn",
  "probability-worked": "Ví dụ: Tìm ngưỡng tăng trưởng tiền gửi",
  "probability-practice": "Thực hành: Tính xác suất theo ngưỡng",
  "uel-finance-r-r-basics-practice": "Thực hành: Tính chênh lệch khi giảm phí",
  "r-basics-r-trace": "Đọc từng bước trong công thức tính số dư",
  "r-basics-r-code": "Viết mã tính số dư cuối kỳ",
  "first-plots-concept": "Kiểm tra số liệu và vẽ biểu đồ theo ngày",
  "first-plots-worked": "Ví dụ: Vẽ biểu đồ khi thiếu số liệu",
  "first-plots-practice": "Thực hành: Cập nhật biểu đồ khi có số liệu mới",
  "r-basics-decision-memo": "Lập báo cáo đối soát Riverbank",
};

export function rFoundationsLesson(key: string) {
  const reading = readingPlans[key as keyof typeof readingPlans];
  if (reading)
    return {
      titleVi: titlesVi[key as keyof typeof readingPlans],
      ...codingInstructions(
        [reading.reading.content, reading.reading.contentVi],
        reading.check,
      ),
      estimatedMinutes: reading.reading.estimatedMinutes,
    };
  const workshop =
    rFoundationsWorkshops[key as keyof typeof rFoundationsWorkshops];
  if (!workshop)
    throw new Error(`Missing R foundations lesson plan for ${key}`);
  const content = bilingual((lang) =>
    key === "uel-finance-r-r-basics-lab"
      ? workshop.content[lang] + "\n\n::study-lab uel-finance-r-r-basics"
      : workshop.content[lang],
  );
  const prepared = {
    ...codingInstructions(content, workshop.check),
    titleVi: titlesVi[key as keyof typeof rFoundationsWorkshops],
  };
  if (key === "r-basics-r-code")
    return {
      ...prepared,
      content: prepared.content.replace("## Quick check in R", "## Task"),
      contentVi: prepared.contentVi.replace(
        "## Kiểm tra nhanh bằng R",
        "## Yêu cầu",
      ),
      estimatedMinutes: workshop.minutes,
    };
  return { ...prepared, estimatedMinutes: workshop.minutes };
}
