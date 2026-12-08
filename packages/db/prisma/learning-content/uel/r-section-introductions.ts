import { bilingual } from "../economics-sessions";
import type { ModuleMaterial, Outline, Text } from "./types";

const outcomes: Record<string, readonly Text[]> = {
  "r-basics": [
    [
      "Store account inputs in named R objects and compute interest, fees, and a closing balance.",
      "Lưu đầu vào tài khoản vào các đối tượng R có tên và tính lãi, phí và số dư cuối kỳ.",
    ],
    [
      "Import a small CSV, preserve leading zeros in account IDs, and count missing balances.",
      "Đọc CSV nhỏ, giữ số 0 đầu mã tài khoản và đếm số dư bị thiếu.",
    ],
    [
      "Use pnorm() and qnorm() to distinguish a probability from a threshold in a deposit-growth model.",
      "Dùng pnorm() và qnorm() để phân biệt xác suất và ngưỡng trong mô hình tăng trưởng tiền gửi.",
    ],
    [
      "Sort dated deposit totals, plot missing days as gaps, and reconcile the final desk report from R output.",
      "Sắp tổng tiền gửi theo ngày, vẽ ngày thiếu thành khoảng trống và đối soát báo cáo cuối bằng kết quả R.",
    ],
  ],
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

export function rSectionIntroduction(
  outline: Outline,
  material: ModuleMaterial,
  index: number,
) {
  const [key, title, scope] = outline.chapters[index]!;
  const [scenario, task, evidence] = material.case;
  const objectives = outcomes[key];
  if (!objectives) throw new Error(`Missing R section outcomes for ${key}`);
  const first = key === "r-basics";
  const [content, contentVi] = bilingual((lang) =>
    [
      first
        ? lang
          ? "Bạn là học viên tại bộ phận tiết kiệm của ngân hàng Riverbank giả định. Nhóm cần đối soát tài khoản 0012 và chuẩn bị một báo cáo tiền gửi có thể chạy lại bằng R. Tài khoản bắt đầu với 100 nghìn đồng, lãi suất 6% cho một kỳ và phí cuối kỳ 2 nghìn đồng. Mã tài khoản, tệp số dư, dự báo tăng trưởng và chuỗi tiền gửi theo ngày đều thuộc hồ sơ này."
          : "You are a trainee on Riverbank's fictional savings desk. The team needs to reconcile account 0012 and prepare a deposit report others can reproduce in R. Account 0012 opens with 100 thousand VND, earns 6% for one period, and pays a 2-thousand-VND fee. The account IDs, balance extract, deposit-growth forecast, and dated deposit totals all belong to this case."
        : scenario[lang],
      `## ${lang ? "Bạn sẽ làm gì?" : "What you will do"}\n\n${
        first
          ? lang
            ? "Trước hết, tính số dư sau lãi và phí, rồi thử các mức phí khác. Sau đó, đọc bảng CSV mà không làm mất số 0 đầu mã. Dùng một mô hình chuẩn đơn giản để khảo sát tăng trưởng tiền gửi tuần và vẽ biểu đồ tổng tiền gửi ngày có một ngày thiếu. Cuối phần, kết hợp đầu ra R thành bản đối soát ngắn."
            : "Start by calculating the closing balance, then compare fee scenarios. Import the CSV without losing the leading zeros. Use a simple normal model for weekly deposit growth and chart daily deposits with one missing day. Finish by combining the R output into a short reconciliation."
          : `${scope[lang]}\n\n${task[lang]}\n\n${evidence[lang]}`
      }`,
      `## ${lang ? "Kết quả học tập" : "Learning outcomes"}\n\n${objectives.map((goal) => "- " + goal[lang]).join("\n")}`,
      first
        ? lang
          ? "## Dữ liệu và cách làm\n\nCác bài cung cấp dữ liệu mẫu ngay trong mã R. Dùng nút **Chạy mã** để xem đầu ra và **Kiểm thử mã** để nộp kết quả. Giữ tiền theo đơn vị nghìn đồng; giữ số liệu tỷ lệ theo thang đo đã ghi trong từng bài."
          : "## Data and workflow\n\nLessons include the sample data in the R code. Use **Run code** to inspect the output and **Check solution** to submit it. Keep monetary values in thousand VND and follow the rate scale specified in each task."
        : "",
    ]
      .filter(Boolean)
      .join("\n\n"),
  );
  return {
    type: "LESSON_INTRODUCTION" as const,
    title: `Introduction: ${title[0]}`,
    titleVi: `Giới thiệu: ${title[1]}`,
    content,
    contentVi,
    estimatedMinutes: first ? 7 : 5,
  };
}
