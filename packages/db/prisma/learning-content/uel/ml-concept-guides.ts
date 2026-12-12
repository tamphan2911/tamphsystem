import { readingSection } from "../reading-structure";
import type { Text } from "./types";

type Guide = { before: Text; after: Text; follow: Text };

export const mlConceptGuides: Readonly<Record<string, Guide>> = {
  "neighbors-vote": {
    before: [
      "This exercise compares both rules on a list of neighbors already selected.",
      "Bài này so hai cách trên cùng danh sách láng giềng đã chọn.",
    ],
    after: [
      "Choose the neighbors first, then apply either voting rule to that same list. For example, with `(distance, label)` pairs `(1, 0)`, `(2, 1)` and `(4, 1)`, the two class-1 neighbors outnumber the class-0 neighbor. Their combined inverse weights are only 1/2 + 1/4, however, less than the nearest neighbor's weight of one. The two rules can therefore predict opposite labels without changing the neighbors.",
      "Chọn các láng giềng trước, rồi áp dụng cả hai cách bỏ phiếu trên cùng danh sách. Ví dụ, ba cặp `(khoảng cách, nhãn)` là `(1, 0)`, `(2, 1)` và `(4, 1)`. Nhãn 1 có hai láng giềng, nhiều hơn nhãn 0. Tuy vậy, tổng trọng số của hai phiếu nhãn 1 chỉ là 1/2 + 1/4, nhỏ hơn trọng số 1 của láng giềng gần nhất. Vì vậy hai cách có thể cho nhãn trái nhau dù không đổi danh sách láng giềng.",
    ],
    follow: [
      "Use the notebook in the worked example to compare both decisions. In practice, start with the same Python function and test what changes when distance is zero for one or more records.",
      "Dùng notebook ở bài ví dụ để so hai kết quả. Sang bài thực hành, dùng lại hàm Python đó để kiểm tra điều gì thay đổi khi có một hoặc nhiều hồ sơ cách đúng 0.",
    ],
  },
  "svm-svm-evaluation": {
    before: [
      "The table is precomputed; this exercise checks evaluation, not calibration fitting. Record ratings on a validation group if you need to select a mapping, then report a new test separately.",
      "Bảng dưới đây đã có xác suất; bài này kiểm tra bước đánh giá, không ước lượng hàm hiệu chỉnh. Nếu cần chọn cách hiệu chỉnh, hãy chọn trên tập xác thực rồi báo kết quả ở một tập kiểm tra mới.",
    ],
    after: [
      "The Brier score for a binary event is the mean of `(predicted probability − actual outcome)²`. For a case with outcome 1, a probability of 0.8 contributes 0.04; a probability of 0.6 contributes 0.16. The former contributes less error even if both mappings rank this case in the same place. Use validation data to choose a mapping, then measure it separately on final test data.",
      "Với một sự kiện có hai kết quả 0 và 1, điểm Brier là trung bình của `(xác suất dự báo − kết quả thật)²`. Nếu kết quả thật là 1, xác suất 0,8 góp 0,04 vào tổng sai số, còn xác suất 0,6 góp 0,16. Cách đầu ít sai hơn ở hồ sơ này dù hai cách có thể xếp hồ sơ ở cùng vị trí. Hãy chọn hàm hiệu chỉnh trên tập xác thực rồi đánh giá riêng trên tập kiểm tra cuối.",
    ],
    follow: [
      "The worked example provides four rows with one outcome and two already computed probabilities per row. Use its notebook to calculate both scores. The practice lesson supplies four new rows to check whether the comparison still holds; neither lesson asks you to fit a calibration model.",
      "Bài ví dụ có bốn dòng; mỗi dòng gồm một kết quả thật và hai xác suất đã tính sẵn. Dùng notebook của bài để tính hai điểm Brier. Bài thực hành cho bốn dòng mới để xem kết luận so sánh có còn đúng không. Cả hai bài đều không yêu cầu huấn luyện mô hình hiệu chỉnh.",
    ],
  },
  "trees-tree-interpretation": {
    before: [
      "No later records means the new event rate is unknown, not zero.",
      "Nếu không có hồ sơ mới thì chưa tính được tỷ lệ, không được ghi 0.",
    ],
    after: [
      "Suppose a leaf saw three events in three training records but only one in two later records. Report 3/3 and 1/2, rather than saying the event probability fell from 100% to 50%. The counts are too small to establish that. For another leaf, 0/2 is an observed zero; 0/0 has no defined rate and should be recorded as missing.",
      "Giả sử một lá có sự kiện ở cả ba hồ sơ huấn luyện, nhưng đợt sau chỉ có một sự kiện trong hai hồ sơ. Hãy báo 3/3 và 1/2; chưa đủ dữ liệu để kết luận xác suất giảm từ 100% xuống 50%. Ở một lá khác, 0/2 là tỷ lệ bằng 0 đã quan sát được; 0/0 thì chưa tính được tỷ lệ và cần để trống.",
    ],
    follow: [
      "Run the worked example notebook to trace cases that land exactly on a branch threshold. The practice lesson supplies a CSV for a separate batch and asks you to check that a leaf with no new records receives a missing rate.",
      "Chạy notebook trong bài ví dụ để lần theo các hồ sơ nằm đúng ngưỡng chia nhánh. Bài thực hành có tệp CSV của một đợt khác; hãy dùng mã để kiểm tra lá không có hồ sơ mới được ghi là chưa có tỷ lệ.",
    ],
  },
};

export function guideMachineLearningConcept(
  body: string,
  stem: string,
  lang: 0 | 1,
) {
  const guide = mlConceptGuides[stem];
  if (!guide || !body.includes(guide.before[lang])) return body;
  const path = `/courses/machine-learning/sessions/machine-learning-${stem}`;
  return [
    body.replace(guide.before[lang], guide.after[lang]),
    readingSection(
      ["From theory to Python", "Từ lý thuyết đến thực hành Python"],
      [
        guide.follow[lang],
        `[${lang ? "Ví dụ có notebook" : "Worked example with notebook"}](${path}-worked) · [${lang ? "Bài thực hành Python" : "Python practice"}](${path}-practice)`,
      ].join("\n\n"),
      lang,
    ),
  ].join("\n\n");
}
