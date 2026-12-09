import { p } from "./module-kit";
import {
  exactly,
  shared as s,
  type EvidenceTopics,
} from "./ml-bank-evidence-types";

export const mlEvidenceFoundations = {
  learning: [
    (n) => ({
      context: p(
        `A merchant forecast starts after day ${n + 1}. Records are complete through day ${n + 4}. Each event row is (day, outflow in million VND).`,
        `Dự báo cho điểm bán bắt đầu sau ngày ${n + 1}. Dữ liệu đã đủ đến hết ngày ${n + 4}. Mỗi dòng là (ngày, tiền chi tính theo triệu đồng).`,
      ),
      code: `t = ${n + 1}\nrows = [(${n + 1}, 100), (${n + 2}, ${n + 2}), (${n + 4}, 8), (${n + 5}, 15)]\nprint(sum(value for day, value in rows if t < day <= t + 3))`,
      ask: exactly(),
      answers: [s(n + 10), s(n + 110), s(n + 25)],
    }),
    (n) => ({
      context: p(
        `There are ${12 + n} eligible records. ${8 + n} had a completed review and ${3 + n} of those had a confirmed event. The remaining four outcomes are unknown.`,
        `Có ${12 + n} hồ sơ đủ điều kiện. Đã rà xong ${8 + n} hồ sơ, trong đó ${3 + n} hồ sơ có sự kiện đã xác nhận. Bốn hồ sơ còn lại chưa biết kết quả.`,
      ),
      ask: p(
        "Which expression calculates the event rate among completed reviews?",
        "Biểu thức nào tính tỷ lệ sự kiện trong nhóm đã rà xong?",
      ),
      answers: [
        s(`${3 + n}/${8 + n}`),
        s(`${3 + n}/${12 + n}`),
        s(`${8 + n}/${12 + n}`),
      ],
    }),
    (n) => ({
      context: p(
        `Disposition labels arrive ${3 + n} days after scoring. Train at the end of day ${21 + n}. Only rows whose labels are available at or before the cutoff may be used.`,
        `Nhãn kết quả đến sau ngày chấm điểm ${3 + n} ngày. Chốt tập huấn luyện vào cuối ngày ${21 + n}. Chỉ dùng dòng đã có nhãn tại mốc đó hoặc trước đó.`,
      ),
      code: `days = [17, 18, 19, ${22 + n}]\nprint([day for day in days if day + ${3 + n} <= ${21 + n}])`,
      ask: exactly(),
      answers: [s("[17, 18]"), s("[17]"), s("[17, 18, 19]")],
    }),
    (n) => ({
      context: p(
        `Two records for each of ${20 + n} customers were collected on different days. The deployment serves only customers the model has never encountered. Both of a customer's rows can contain stable behavioral patterns.`,
        `Mỗi khách trong ${20 + n} khách có hai hồ sơ ghi ở hai ngày khác nhau. Mô hình sẽ phục vụ khách chưa từng xuất hiện khi huấn luyện. Hai dòng của cùng khách có thể mang những dấu hiệu ổn định giống nhau.`,
      ),
      ask: p(
        "Which validation split answers the deployment question?",
        "Cách chia nào đánh giá đúng mục tiêu triển khai?",
      ),
      answers: [
        p(
          "Split by customer ID and keep that customer's rows together.",
          "Chia theo mã khách, giữ mọi hồ sơ của cùng khách trong một tập.",
        ),
        p(
          "Split rows at random and ensure the same customer can appear on both sides.",
          "Chia ngẫu nhiên theo dòng, để cùng khách có thể xuất hiện ở cả hai tập.",
        ),
        p(
          "Fit the scaler and model on all customers, then score the last row of each customer.",
          "Ước lượng thang đo và mô hình từ mọi khách, rồi chấm dòng cuối của từng khách.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `A frozen classifier was evaluated on ${40 + n} later records. There are ${10 + n} confirmed events, 20 confirmed non-events, and 10 outcomes still pending. Exactly ${5 + n} of the confirmed events were flagged; the pending outcomes will mature next week.`,
        `Mô hình đã chốt được đánh giá trên ${40 + n} hồ sơ phát sinh sau. Có ${10 + n} sự kiện đã xác nhận, 20 hồ sơ đã xác nhận không có sự kiện và 10 hồ sơ chưa biết kết quả. Trong các sự kiện đã xác nhận, ${5 + n} được gắn cờ. Tuần tới mới đủ thời gian biết các nhãn còn lại.`,
      ),
      ask: p(
        "Which report distinguishes interim recall from final recall?",
        "Cách báo nào phân biệt độ bao phủ tạm thời với kết quả cuối?",
      ),
      answers: [
        p(
          `Give interim recall ${5 + n}/${10 + n} among known events; wait before reporting final recall.`,
          `Báo độ bao phủ tạm thời ${5 + n}/${10 + n} trong số sự kiện đã biết; chờ đủ nhãn mới báo chính thức.`,
        ),
        p(
          `Treat all pending cases as events and report final recall ${5 + n}/${20 + n}.`,
          `Coi mọi hồ sơ chưa biết là có sự kiện, báo kết quả cuối ${5 + n}/${20 + n}.`,
        ),
        p(
          `Treat all pending cases as confirmed non-events and report ${5 + n}/${10 + n} as final recall now.`,
          `Coi mọi hồ sơ chưa biết là đã xác nhận không có sự kiện và báo ngay ${5 + n}/${10 + n} là kết quả cuối.`,
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Same-period validation MAE is ${2 + n} for the baseline and ${3 + n} for the flexible model. On a later cohort MAE is ${5 + n} and ${6 + n}, respectively. All errors are in million VND; both models use the same outcome definitions.`,
        `Trong tập xác thực cùng kỳ, MAE của mô hình chuẩn là ${2 + n}, mô hình linh hoạt là ${3 + n}. Sang đợt sau, MAE lần lượt là ${5 + n} và ${6 + n}. Sai số tính theo triệu đồng, hai mô hình dùng cùng định nghĩa kết quả.`,
      ),
      ask: p(
        "What conclusion follows without additional evidence?",
        "Có thể kết luận gì từ riêng các số này?",
      ),
      answers: [
        p(
          "Both deteriorate by the same amount; the results do not isolate the reason.",
          "Cả hai cùng tăng sai số một mức; chưa xác định được nguyên nhân.",
        ),
        p(
          "Only the flexible model deteriorates, proving it memorized training data.",
          "Chỉ mô hình linh hoạt kém đi, chứng tỏ nó học thuộc dữ liệu.",
        ),
        p(
          "The flexible model has lower error after the cohort changes.",
          "Mô hình linh hoạt có sai số thấp hơn sau khi nhóm thay đổi.",
        ),
      ],
    }),
  ],
  linear: [
    (n) => ({
      context: p(
        "The raw count is in orders; the model coefficient is per thousand orders. Expense is in million VND.",
        "Đầu vào là số đơn, còn hệ số hồi quy tính theo nghìn đơn. Chi phí tính bằng triệu đồng.",
      ),
      code: `orders = ${1000 * (n + 1)}\nactual = ${8 + 2 * n}\nfit = 5 + 2 * (orders // 1000)\nprint(actual - fit)`,
      ask: exactly(),
      answers: [s(1), s(-1), s(7 + 2 * n)],
    }),
    (n) => ({
      context: p(
        `A model sees order volumes from 2 to ${6 + n} thousand. A quoted total uses the same service flag but ${7 + n} thousand orders.`,
        `Tập huấn luyện có lượng đơn từ 2 đến ${6 + n} nghìn. Một dự báo giữ nguyên cờ dịch vụ nhưng dùng ${7 + n} nghìn đơn.`,
      ),
      ask: p(
        "Which caveat belongs next to the quote?",
        "Cần nêu lưu ý gì cạnh giá trị dự báo?",
      ),
      answers: [
        p(
          "This volume is outside the training range, so the fitted slope is being extrapolated.",
          "Lượng đơn nằm ngoài khoảng huấn luyện; mô hình đang ngoại suy hệ số.",
        ),
        p(
          "Since the flag is unchanged, all predictor values are within support.",
          "Vì cờ dịch vụ không đổi nên mọi đầu vào đều nằm trong vùng huấn luyện.",
        ),
        p(
          "The fitted residual for the future record is known before its cost is observed.",
          "Đã biết phần dư của hồ sơ tương lai trước khi biết chi phí thực tế.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "The first three levels are known when the fourth is forecast. Compare a last-value rule with an average change (drift) rule.",
        "Ba mức đầu đã biết khi dự báo mức thứ tư. So cách dùng mức gần nhất với cách cộng mức thay đổi trung bình.",
      ),
      code: `history = [${10 + n}, ${12 + n}, ${16 + n}]\nlast = history[-1]\ndrift = (last - history[0]) // (len(history)-1)\nprint(last, last + drift)`,
      ask: exactly(""),
      answers: [
        s(`${16 + n} ${19 + n}`),
        s(`${16 + n} ${20 + n}`),
        s(`${19 + n} ${16 + n}`),
      ],
    }),
    (n) => ({
      context: p(
        "The rows below give asset, market and risk-free return in percent. The fitted one-factor model has intercept zero and beta 2.",
        "Mỗi dòng ghi tỷ suất của tài sản, thị trường và phi rủi ro theo phần trăm. Mô hình một nhân tố có hệ số chặn 0 và beta 2.",
      ),
      code: `asset, market, rf = ${5 + n}, ${3 + n}, 1\nprint((asset-rf) - 2*(market-rf))`,
      ask: exactly(
        p(
          "The result is in percentage points.",
          "Kết quả tính theo điểm phần trăm.",
        ),
      ),
      answers: [s(-n), s(2 - n), s(-1 - n)],
    }),
    (n) => ({
      context: p(
        `At the end of month ${6 + n}, an analyst fits on the earlier months and reports mean error against month ${7 + n}. The regression input is the market return realized during month ${7 + n}; no forecast of that input existed at the cutoff.`,
        `Cuối tháng ${6 + n}, nhóm huấn luyện bằng các tháng trước rồi báo sai số cho tháng ${7 + n}. Đầu vào của hồi quy là tỷ suất thị trường thực tế của chính tháng ${7 + n}; tại thời điểm chốt chưa có dự báo cho đầu vào đó.`,
      ),
      ask: p(
        "Which interpretation of the comparison is defensible?",
        "Cách diễn giải nào phù hợp?",
      ),
      answers: [
        p(
          "It evaluates conditional fit using an observed market move, not a real-time forecast.",
          "Đây là đánh giá có điều kiện theo biến động thị trường đã biết, không phải dự báo tại thời điểm chốt.",
        ),
        p(
          "It is a real-time forecast because the coefficients were fitted on older rows.",
          "Đây là dự báo đúng thời điểm vì hệ số được huấn luyện trên các dòng cũ.",
        ),
        p(
          "Subtracting the risk-free rate makes that future market return available earlier.",
          "Trừ tỷ suất phi rủi ro giúp biết trước tỷ suất thị trường tương lai.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "The fitted coefficient is 2 and the current example has predictor 1. A developer logs the new loss after applying one squared-error gradient step.",
        "Hệ số hiện tại là 2, biến đầu vào bằng 1. Nhóm ghi lại mất mát sau một bước cập nhật theo đạo hàm sai số bình phương.",
      ),
      code: `b, y = 2, ${4 + n}\ngrad = 2 * (b-y)\nb -= 2 * grad\nprint((b-y)**2)`,
      ask: p(
        "How does the printed loss compare with the starting loss?",
        "Mất mát in ra so với ban đầu thế nào?",
      ),
      answers: [
        p(
          "Nine times larger; the update overshot.",
          "Gấp chín lần; bước cập nhật đã vượt qua điểm cực tiểu.",
        ),
        p(
          "One ninth as large; the step moves toward the target.",
          "Chỉ còn một phần chín; bước cập nhật tiến gần nhãn thật.",
        ),
        p(
          "The same, because only the sign of the residual changed.",
          "Không đổi, vì phần dư chỉ đổi dấu.",
        ),
      ],
    }),
  ],
} satisfies EvidenceTopics;
