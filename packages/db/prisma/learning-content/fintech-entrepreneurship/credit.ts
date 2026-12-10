import { fintechLesson, source, sources, t } from "./model";

export const credit = [
  fintechLesson({
    key: "compare-loss-without-mixing-horizons",
    title: t(
      "Separate the chance of default from the loss if it happens",
      "Tách xác suất vỡ nợ khỏi mức tổn thất nếu vỡ nợ",
    ),
    concept: t(
      "Probability of default (PD) is the chance of default over a stated period. Loss given default (LGD) is the part of exposure expected not to be recovered if default occurs. Exposure at default (EAD) is the amount at risk at that event. Multiplying the three gives a simple scenario estimate of expected credit loss, not the largest possible loss or an accounting provision.",
      "Xác suất vỡ nợ (PD) là khả năng xảy ra vỡ nợ trong một khoảng thời gian xác định. Tỷ lệ tổn thất khi vỡ nợ (LGD) là phần dư nợ dự kiến không thu hồi được nếu vỡ nợ. Dư nợ tại thời điểm vỡ nợ (EAD) là số tiền chịu rủi ro vào lúc đó. Nhân ba đại lượng cho một ước tính đơn giản về tổn thất tín dụng kỳ vọng, không phải khoản lỗ lớn nhất hay mức dự phòng kế toán.",
    ),
    method: t(
      "Compare estimates only when the horizon, definition of default and exposure units match. Express PD and LGD as fractions. Compute one scenario at a time; when stress affects both PD and LGD, multiply the stressed values rather than adding their percentage changes. This teaching calculation does not use time discounting or multiple future exposure paths.",
      "Chỉ so sánh các ước tính dùng cùng kỳ đo, cùng định nghĩa vỡ nợ và cùng đơn vị dư nợ. Đổi PD và LGD từ phần trăm sang số thập phân. Tính riêng từng kịch bản: khi điều kiện xấu làm cả PD lẫn LGD tăng, nhân các giá trị mới thay vì cộng mức tăng phần trăm. Phép tính trong bài không chiết khấu và không mô hình hóa nhiều đường đi của dư nợ.",
    ),
    worked: t(
      "On a fictional 20 million VND exposure, use 3% PD and 40% LGD for a 12-month scenario. Expected loss is 20,000,000 × 0.03 × 0.40 = 240,000 VND. If PD alone doubles, expected loss doubles under this model. The borrower is not expected to lose or pay exactly 240,000 VND; the figure averages across possible outcomes.",
      "Với khoản dư nợ giả định 20 triệu đồng, dùng PD 3% và LGD 40% cho kịch bản 12 tháng. Tổn thất kỳ vọng là 20.000.000 × 0,03 × 0,40 = 240.000 đồng. Nếu chỉ PD tăng gấp đôi, tổn thất kỳ vọng cũng gấp đôi theo mô hình này. Con số 240.000 đồng không phải khoản khách chắc chắn phải trả hay ngân hàng chắc chắn mất; đó là bình quân theo các kết quả có thể xảy ra.",
    ),
    variation: t(
      "An extra guarantee may decrease LGD without changing PD. Conversely, a weaker customer cash-flow position can change PD without making recoveries mechanically lower. Reassess both assumptions before using the model for different merchant segments.",
      "Bảo lãnh bổ sung có thể làm giảm LGD mà không đổi PD. Ngược lại, dòng tiền của khách yếu đi có thể làm PD tăng nhưng không tự động làm số tiền thu hồi giảm. Hãy kiểm tra lại cả hai giả định trước khi áp dụng cho nhóm khách khác.",
    ),
    practice: [
      t(
        "In a spreadsheet compare two 12-month scenarios for 50 million VND EAD. Base: PD 2%, LGD 30%. Stress: PD 5%, LGD 45%. Report base loss, stressed loss and the difference in VND. Name one reason the result is not a worst-case bound.",
        "Dùng bảng tính để so hai kịch bản 12 tháng, cùng EAD 50 triệu đồng. Cơ sở: PD 2%, LGD 30%. Bất lợi: PD 5%, LGD 45%. Ghi tổn thất cơ sở, tổn thất bất lợi và mức tăng bằng đồng; nêu một lý do đây không phải cận tổn thất tối đa.",
      ),
      t(
        "Base: 50,000,000 × 0.02 × 0.30 = 300,000 VND. Stress: 50,000,000 × 0.05 × 0.45 = 1,125,000 VND, up 825,000 VND. The stressed estimate remains a probability-weighted average and does not bound actual loss if default occurs.",
        "Cơ sở: 50.000.000 × 0,02 × 0,30 = 300.000 đồng. Bất lợi: 50.000.000 × 0,05 × 0,45 = 1.125.000 đồng, tăng 825.000 đồng. Ước tính bất lợi vẫn là giá trị bình quân theo xác suất, không đặt giới hạn cho tổn thất thực nếu xảy ra vỡ nợ.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10: credit administration, measurement and monitoring",
      t(
        "Find why estimating loss does not replace borrower review and ongoing monitoring. The supervisory guidance is for banks; the lesson calculation is illustrative.",
        "Tìm lý do ước tính tổn thất không thay thế việc rà soát khách vay và theo dõi khoản vay. Hướng dẫn giám sát dành cho ngân hàng; phép tính trong bài chỉ để minh họa.",
      ),
    ),
    check: [
      t(
        "Two teams report PD of 2% and 3%. The first measures three months; the second measures twelve. What is missing before comparing risk?",
        "Hai nhóm báo cáo PD 2% và 3%. Nhóm đầu đo trong ba tháng, nhóm sau đo trong mười hai tháng. Cần làm gì trước khi so sánh rủi ro?",
      ),
      t(
        "Put estimates on a common horizon and use the same definition of default.",
        "Đưa về cùng kỳ đo và dùng cùng định nghĩa vỡ nợ.",
      ),
      t(
        "Rank the first group as safer because 2% is smaller.",
        "Xếp nhóm đầu an toàn hơn vì 2% nhỏ hơn.",
      ),
      t(
        "Assume that the first group's annual PD is exactly 8% in every case.",
        "Mặc định PD cả năm của nhóm đầu luôn đúng bằng 8%.",
      ),
    ],
    explanation: t(
      "The chances apply to different periods. Annualizing by simple multiplication assumes a pattern that is not given, and differences in default definitions can also distort the comparison.",
      "Hai xác suất ứng với hai khoảng thời gian khác nhau. Nhân thẳng để quy năm là thêm một giả định chưa có căn cứ; định nghĩa vỡ nợ khác nhau cũng có thể làm sai lệch so sánh.",
    ),
    minutes: 18,
    workshop: true,
  }),
];
