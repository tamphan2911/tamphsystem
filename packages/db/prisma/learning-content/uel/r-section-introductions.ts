import { bilingual } from "../economics-sessions";
import type { ModuleMaterial, Outline, Text } from "./types";

const outcomes: Record<string, readonly Text[]> = {
  "r-structures": [
    [
      "Choose a vector, matrix, or data frame based on the types and labels you need to preserve.",
      "Chọn vectơ, ma trận hoặc khung dữ liệu theo kiểu và nhãn cần giữ.",
    ],
    [
      "Keep asset codes and dates attached to observations when reshaping or combining tables.",
      "Giữ mã tài sản và ngày đi cùng quan sát khi đổi dạng hoặc ghép bảng.",
    ],
    [
      "Compare compounded returns with the sum of period returns and describe when they differ.",
      "So sánh lợi suất lũy kế với tổng lợi suất các kỳ và giải thích khi nào chúng khác nhau.",
    ],
  ],
  "r-charts": [
    [
      "Choose a distribution or time-series plot based on the question the report needs to answer.",
      "Chọn biểu đồ phân phối hoặc chuỗi thời gian theo câu hỏi của báo cáo.",
    ],
    [
      "Normalize investment series to a shared starting value and align dates before comparing paths.",
      "Chuẩn hóa chuỗi đầu tư về cùng mức ban đầu và căn ngày trước khi so sánh.",
    ],
    [
      "Label the unit, benchmark, and gaps so the reader can interpret the comparison.",
      "Ghi rõ đơn vị, chuẩn đối chiếu và khoảng trống để người đọc hiểu phép so sánh.",
    ],
  ],
  "r-series": [
    [
      "Construct lags without using future values and identify gaps before fitting a series.",
      "Tạo độ trễ mà không dùng dữ liệu tương lai và phát hiện khoảng trống trước khi ước lượng.",
    ],
    [
      "Inspect stationarity and residual dependence when selecting a model.",
      "Kiểm tra tính dừng và sự phụ thuộc của phần dư khi chọn mô hình.",
    ],
    [
      "Compare an out-of-sample forecast with a baseline using a time-ordered split.",
      "So sánh dự báo ngoài mẫu với mô hình cơ sở bằng cách chia theo thứ tự thời gian.",
    ],
  ],
  "r-risk": [
    [
      "Compute returns and compare volatility and downside measures.",
      "Tính lợi suất và so sánh độ biến động với thước đo rủi ro phía giảm.",
    ],
    [
      "Estimate a Value at Risk threshold and explain the role of the time horizon and confidence level.",
      "Ước lượng ngưỡng VaR và giải thích vai trò của kỳ hạn và mức tin cậy.",
    ],
    [
      "Compare predicted tail risk with observed exceptions and a stress scenario.",
      "So rủi ro đuôi dự báo với số lần vượt ngưỡng thực tế và một kịch bản sức ép.",
    ],
  ],
  "r-pricing": [
    [
      "Build an excess-return regression and distinguish intercept, exposures, and residuals.",
      "Lập hồi quy lợi suất vượt trội và phân biệt hệ số chặn, mức độ nhạy và phần dư.",
    ],
    [
      "Compare a one-factor model with a multifactor model using the same observations.",
      "So sánh mô hình một nhân tố với mô hình đa nhân tố trên cùng tập quan sát.",
    ],
    [
      "Check whether coefficient estimates and conclusions hold across the policy change.",
      "Kiểm tra hệ số ước lượng và kết luận có ổn định qua thay đổi chính sách không.",
    ],
  ],
  "r-volatility": [
    [
      "Update a conditional variance estimate and explain why recent shocks matter.",
      "Cập nhật phương sai có điều kiện và giải thích vai trò của cú sốc gần đây.",
    ],
    [
      "Compare model behavior across regimes and identify assumptions behind the estimates.",
      "So sánh hành vi mô hình giữa các chế độ và xác định giả định của ước lượng.",
    ],
    [
      "Use residuals and validation to evaluate whether the current risk estimate remains credible.",
      "Dùng phần dư và kiểm định để đánh giá mức độ tin cậy của ước lượng rủi ro hiện tại.",
    ],
  ],
  "r-portfolios": [
    [
      "Summarize expected returns and covariance in inputs for a portfolio comparison.",
      "Tóm tắt lợi suất kỳ vọng và hiệp phương sai để so sánh danh mục.",
    ],
    [
      "Compare feasible long-only weights with an unconstrained allocation.",
      "So sánh tỷ trọng chỉ mua khả thi với phương án phân bổ không ràng buộc.",
    ],
    [
      "Test whether a small change in inputs materially changes the chosen allocation.",
      "Kiểm tra thay đổi nhỏ ở đầu vào có làm đổi đáng kể phân bổ đã chọn không.",
    ],
  ],
  "r-derivatives": [
    [
      "Distinguish the settlement of a futures position from an option payoff.",
      "Phân biệt khoản thanh toán vị thế tương lai với khoản chi trả quyền chọn.",
    ],
    [
      "Compute payoff and net profit across underlying-price scenarios.",
      "Tính khoản chi trả và lãi ròng theo các kịch bản giá tài sản cơ sở.",
    ],
    [
      "Explain which inputs affect a hedge decision and why expected payoff alone does not determine price.",
      "Giải thích đầu vào nào ảnh hưởng quyết định phòng ngừa và vì sao khoản chi trả kỳ vọng chưa đủ để xác định giá.",
    ],
  ],
  "r-indicators": [
    [
      "Compute trailing indicators on a sorted price series.",
      "Tính chỉ báo quá khứ trên chuỗi giá đã sắp xếp.",
    ],
    [
      "Align the date a signal is known with the date a trade can occur.",
      "Căn ngày tín hiệu xuất hiện với ngày có thể giao dịch.",
    ],
    [
      "Compare performance with a baseline after accounting for costs and avoiding future information.",
      "So hiệu quả với phương án cơ sở sau khi tính chi phí và tránh dùng thông tin tương lai.",
    ],
  ],
  "r-ml": [
    [
      "Set up training and validation periods with a simple baseline forecast.",
      "Thiết lập kỳ huấn luyện và kiểm định với một dự báo cơ sở đơn giản.",
    ],
    [
      "Compare models on unseen observations using an error metric.",
      "So sánh mô hình trên quan sát chưa thấy bằng một thước đo sai số.",
    ],
    [
      "Explain why reporting changes or future information can undermine apparent gains.",
      "Giải thích vì sao thay đổi báo cáo hoặc thông tin tương lai có thể làm mất lợi thế tưởng chừng có được.",
    ],
  ],
};

function foundationsIntroduction() {
  const [content, contentVi] = [
    `## Topics covered

- **R basics.** Assign values, name objects, and compare results.
- **Savings balances.** Calculate interest and the closing balance, then compare fee policies.
- **CSV data.** Preserve account IDs and distinguish missing balances from zero.
- **Probability and quantiles.** Use \`pnorm()\` and \`qnorm()\` to analyze weekly deposit growth.
- **Daily plots.** Sort observations by date, summarize recorded deposits, and show gaps.

## The Riverbank case

You're helping the savings team at Riverbank, a fictional bank, review its deposit records. Start with account 0012. It opens with 100 thousand VND, earns 6% for one period, and pays a fee of 2 thousand VND at the end of the period. The same case gives you a CSV export of closing balances, a model for weekly growth, and a daily deposit file with one missing amount.

## Learning outcomes

- Write an R script that shows how interest and fees affect the account balance.
- Read a CSV and report the sum of known balances alongside the number of missing values.
- Find a probability or a growth threshold under a normal model and explain what the result means.
- Plot a dated series without filling gaps, and use R output to support a short reconciliation note.

## Practice in R

The exercises supply the sample data. Select **Run code** to inspect the output and **Check solution** to submit it. Unless a task says otherwise, monetary amounts are in thousand VND.`,
    `## Nội dung phần học

- **Làm quen với R:** đặt tên, gán giá trị và so sánh kết quả.
- **Tính số dư tiết kiệm:** tính lãi, trừ phí và so sánh các mức phí.
- **Đọc tệp CSV:** giữ số 0 ở đầu mã tài khoản và phân biệt số dư bằng 0 với số dư chưa có dữ liệu.
- **Xác suất và phân vị:** tìm xác suất hoặc ngưỡng tăng trưởng tiền gửi bằng \`pnorm()\` và \`qnorm()\`.
- **Biểu đồ theo ngày:** sắp xếp số liệu theo thời gian, tính thống kê tóm tắt và thể hiện ngày thiếu dữ liệu.

## Tình huống Riverbank

Bạn hỗ trợ bộ phận tiết kiệm của ngân hàng giả định Riverbank rà soát số liệu tiền gửi. Công việc bắt đầu từ sao kê tài khoản 0012: đầu kỳ có 100 nghìn đồng, lãi suất 6% cho một kỳ và phí 2 nghìn đồng thu cuối kỳ.

Sau khi đối chiếu số dư trên sao kê, bạn sẽ kiểm tra tệp CSV của bộ phận, phân tích khả năng tiền gửi tăng chậm trong tuần và vẽ biểu đồ cho một bảng số liệu còn thiếu một ngày. Cuối phần, bạn dùng kết quả từ R để viết một bản đối soát ngắn.

## Sau phần này, bạn có thể

- Viết đoạn mã R tính tiền lãi và số dư sau phí, đồng thời chỉ ra khoản nào làm số dư thay đổi.
- Đọc tệp CSV đúng kiểu dữ liệu, tính tổng các số dư đã biết và đếm số tài khoản chưa có số liệu.
- Tìm xác suất hoặc ngưỡng tăng trưởng theo giả định phân phối chuẩn và diễn giải kết quả.
- Vẽ biểu đồ theo ngày, giữ khoảng trống cho ngày thiếu dữ liệu và dùng số liệu từ R để giải thích kết luận.

## Thực hành trong R

Mỗi bài có sẵn dữ liệu mẫu. Chọn **Chạy mã** để xem kết quả, sau đó chọn **Kiểm thử bài làm** khi đã sẵn sàng nộp. Các khoản tiền tính bằng nghìn đồng, trừ khi đề bài ghi đơn vị khác.`,
  ] as const;
  return {
    type: "LESSON_INTRODUCTION" as const,
    title: "Introduction: R foundations",
    titleVi: "Bắt đầu với R",
    content,
    contentVi,
    estimatedMinutes: 7,
  };
}

export function rSectionIntroduction(
  outline: Outline,
  material: ModuleMaterial,
  index: number,
) {
  const [key, title, scope] = outline.chapters[index]!;
  if (key === "r-basics") return foundationsIntroduction();
  const [scenario, task, evidence] = material.case;
  const objectives = outcomes[key];
  if (!objectives) throw new Error(`Missing R section outcomes for ${key}`);
  const [content, contentVi] = bilingual((lang) =>
    [
      scenario[lang],
      `## ${lang ? "Bạn sẽ làm gì?" : "What you will do"}\n\n${scope[lang]}\n\n${task[lang]}\n\n${evidence[lang]}`,
      `## ${lang ? "Kết quả học tập" : "Learning outcomes"}\n\n${objectives.map((goal) => "- " + goal[lang]).join("\n")}`,
    ].join("\n\n"),
  );
  return {
    type: "LESSON_INTRODUCTION" as const,
    title: `Introduction: ${title[0]}`,
    titleVi: `Giới thiệu: ${title[1]}`,
    content,
    contentVi,
    estimatedMinutes: 5,
  };
}
