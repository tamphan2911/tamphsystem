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
  "Bạn đã đối soát tiết kiệm và lập báo cáo tiền gửi Riverbank. Bài ôn có giới hạn thời gian kiểm tra khả năng áp dụng cùng phương pháp với đầu vào mới. Xem lại cách mã R tách lãi và phí, giữ mã tài khoản, theo dõi ô thiếu và dùng mô hình chuẩn để kiểm tra ngưỡng tăng trưởng.\n\n## Chuẩn bị trước khi bắt đầu\n\n1. Chạy lại ví dụ tài khoản và phí với đầu vào thay đổi. Kiểm tra kết quả nào cần giữ nguyên.\n2. Xem lại bài CSV và biểu đồ. Giải thích sự khác nhau giữa số 0 đã xác nhận và ô thiếu.\n3. Chạy cả hai hàm xác suất với cùng tham số. Xác nhận ngưỡng và xác suất trả lời hai câu hỏi khác nhau.\n\nBài ôn ghi câu trả lời vào biểu mẫu có giới hạn thời gian. Hãy dùng R cho phần tính toán trước khi nhập kết quả được yêu cầu.",
];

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

export function rFoundationsLesson(key: string) {
  const reading = readingPlans[key as keyof typeof readingPlans];
  if (reading)
    return {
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
  const prepared = codingInstructions(content, workshop.check);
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
