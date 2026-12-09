import { independentPractice } from "../reading-structure";
import { p } from "./data-mining-inherited-types";
import type { Text } from "./types";

type Memo = { title: Text; case: Text; task: Text; answer: Text };

const memos: Record<string, Memo> = {
  workflow: {
    title: p(
      "Write a review policy that fits the team",
      "Viết quy tắc rà soát phù hợp sức xử lý",
    ),
    case: p(
      "A shop can check 12 of 80 checkout orders. Nine later return. A ranking based on amount finds four of the nine in 12 reviews; a ranking using amount and distance finds six in 12. An optional customer-contact score was not available at checkout. The outcome is a return within 14 days.",
      "Cửa hàng có thể rà soát 12 trong 80 đơn lúc đặt. Sau đó có chín đơn bị trả. Xếp theo số tiền phát hiện bốn trong chín ca với 12 lượt xem; xếp theo số tiền và khoảng cách phát hiện sáu với 12 lượt. Điểm liên hệ khách chưa có lúc đặt đơn. Kết quả là đơn có bị trả trong 14 ngày hay không.",
    ),
    task: p(
      "Write a brief naming one row per order, permitted inputs, capacity and observation window. Compare both policies on the same cases using precision and recall. End with one claim the comparison does not justify.",
      "Viết đề xuất nêu mỗi dòng là một đơn, biến dùng được, giới hạn xử lý và thời hạn theo dõi. So hai quy tắc trên cùng tập đơn bằng precision và recall. Cuối bài, nêu một kết luận không thể rút ra từ số liệu này.",
    ),
    answer: p(
      "Amount only: precision 4/12, recall 4/9. Both features: 6/12 and 6/9 at equal workload. Prefer the second for further validation if distance is truly available at checkout. The figures do not establish that reviews prevent returns.",
      "Chỉ số tiền: precision 4/12, recall 4/9. Hai biến: 6/12 và 6/9 với cùng khối lượng. Ưu tiên kiểm định thêm cách thứ hai nếu khoảng cách có lúc đặt. Các con số không chứng minh rà soát ngăn việc trả hàng.",
    ),
  },
  preparation: {
    title: p(
      "Reconcile two fee exports without inventing data",
      "Đối chiếu hai tệp phí mà không tự điền số",
    ),
    case: p(
      "Feed A uses VND: fees are 0, 5,000 and blank for A1–A3. Feed B uses thousand VND: B1=4, B2=6, B3=500. A source receipt confirms the wholesale B3 fee of 500 thousand. All six IDs are distinct.",
      "Nguồn A tính theo đồng: phí A1–A3 là 0, 5.000 và trống. Nguồn B tính theo nghìn đồng: B1=4, B2=6, B3=500. Chứng từ nguồn xác nhận B3 là phí bán sỉ 500 nghìn. Sáu mã đều khác nhau.",
    ),
    task: p(
      "Build a reconciliation table with raw value, unit, converted VND and a missing flag. Report count observed, total known fees, and observed mean. Explain what not to do with A3 and B3.",
      "Lập bảng đối chiếu gồm số gốc, đơn vị, số quy đổi ra đồng và cờ thiếu. Báo số có giá trị, tổng phí đã biết và trung bình quan sát. Giải thích không nên xử lý A3 và B3 thế nào.",
    ),
    answer: p(
      "Five observed, one blank; converted figures are 0, 5,000, missing, 4,000, 6,000 and 500,000. Total 515,000 VND, observed mean 103,000 VND. Do not fill A3 with zero or drop B3 merely for being large. Show a separately labeled typical-value statistic if needed.",
      "Năm số đã biết, một ô thiếu; sau quy đổi là 0, 5.000, thiếu, 4.000, 6.000 và 500.000. Tổng 515.000 đồng, trung bình quan sát 103.000 đồng. Không gán 0 cho A3 hoặc loại B3 chỉ vì lớn. Có thể báo thêm một chỉ số điển hình nhưng phải ghi tên riêng.",
    ),
  },
  visualization: {
    title: p(
      "Defend a chart during an apparent outage",
      "Bảo vệ cách vẽ biểu đồ khi nghi có sự cố",
    ),
    case: p(
      "At hours 08:00, 09:00, 10:00 and 11:00, pairs of attempts and failures are (200,8), (100,6), missing, (400,8). Separately, delay intervals 0–5 and 5–15 minutes contain 30 observations each.",
      "Vào 08:00, 09:00, 10:00 và 11:00, cặp (lượt thử; lỗi) lần lượt là (200;8), (100;6), thiếu dữ liệu, (400;8). Riêng phân phối độ trễ có hai khoảng 0–5 và 5–15 phút, mỗi khoảng có 30 lượt.",
    ),
    task: p(
      "Make two chart specifications or sketches: hourly rates on a time axis and an unequal-width density histogram. State both denominators, what to show at 10:00, and whether the highest count identifies the highest rate.",
      "Phác hai biểu đồ: tỷ lệ lỗi theo giờ trên trục thời gian, và biểu đồ mật độ với hai khoảng khác độ rộng. Ghi cả hai loại mẫu số, cách hiện 10:00 và cho biết nơi nhiều lỗi nhất có phải nơi tỷ lệ cao nhất không.",
    ),
    answer: p(
      "Rates: 4%, 6%, gap and 2%, with attempts beside each. Counts tie at eight in two hours; 09:00 has the highest measured rate. The histogram has equal areas of 0.5 and densities 0.10 and 0.05 per minute. A missing hour is not evidence of zero failure.",
      "Tỷ lệ 4%, 6%, đứt đoạn và 2%, kèm số lượt thử. Hai giờ cùng nhiều nhất với tám lỗi; 09:00 có tỷ lệ quan sát cao nhất. Hai cột mật độ có diện tích bằng 0,5 và chiều cao 0,10, 0,05 trên mỗi phút. Thiếu dữ liệu một giờ không chứng minh giờ đó không lỗi.",
    ),
  },
  features: {
    title: p(
      "Choose between interpretable inputs and a compact projection",
      "Chọn giữa biến dễ giải thích và phép chiếu gọn",
    ),
    case: p(
      "On the same two validation windows, a baseline has MAE 8 and 9 minutes. An interpretable three-input model has 7.4 and 8.5. PCA using only timely fields gives 7.1 and 8.8. The team values reliability across periods and requires at least 0.4 minute gain in each.",
      "Trên cùng hai kỳ kiểm định, đối chứng có MAE 8 và 9 phút. Mô hình ba biến dễ giải thích có 7,4 và 8,5. PCA chỉ dùng biến có đúng lúc cho 7,1 và 8,8. Nhóm yêu cầu giảm sai số ít nhất 0,4 phút ở mỗi kỳ.",
    ),
    task: p(
      "Build a table of validation gains and select a candidate. Explain which data fit scaling and the projection, what a saved model must contain, and why you cannot choose from the variance share alone.",
      "Lập bảng mức giảm sai số và chọn ứng viên. Nêu tập dùng để tính thang đo và phép chiếu, mô hình đã lưu phải có gì và vì sao không chọn chỉ dựa vào tỷ lệ phương sai.",
    ),
    answer: p(
      "Interpretable gains 0.6 and 0.5; PCA gains 0.9 and 0.2. Only the former meets both limits. Fit each preprocessing step inside training and preserve its parameters and feature definitions. Variance share is not performance on the target.",
      "Mô hình dễ giải thích giảm 0,6 và 0,5; PCA giảm 0,9 và 0,2. Chỉ cách đầu đạt cả hai kỳ. Tính mọi bước tiền xử lý trong tập huấn luyện, lưu tham số và định nghĩa biến. Tỷ lệ phương sai không đo chất lượng dự báo nhãn.",
    ),
  },
  similarity: {
    title: p(
      "Decide whether a cluster is stable enough to use",
      "Đánh giá cụm có đủ ổn định để sử dụng chưa",
    ),
    case: p(
      "An analyst groups 20 merchants. In membership audit, the large cluster contains 12 merchants at the original scale, 10 after standardizing and 11 with another seed. Eight merchants are in it in all three runs. Two of the nonstable assignments are wholesale merchants; territory is an ID, not a distance.",
      "Nhóm phân cụm 20 cửa hàng. Cụm lớn có 12 cửa hàng ở thang gốc, 10 sau chuẩn hóa và 11 khi đổi điểm khởi tạo. Có tám cửa hàng cùng nằm trong cụm ở cả ba lượt. Hai trường hợp hay đổi là cửa hàng bán sỉ; mã địa bàn không phải khoảng cách.",
    ),
    task: p(
      "Describe a membership audit, report stable count relative to the original cluster, and propose a way to check the two wholesale rows before changing policy.",
      "Mô tả cách kiểm tra thành viên, báo số ổn định trên cụm ban đầu và đề xuất cách rà hai dòng bán sỉ trước khi đổi chính sách.",
    ),
    answer: p(
      "List one row per merchant and one assignment per run, aligning groups by membership rather than numeric label. The common core is 8/12 of the original large group. Inspect value definitions and scale sensitivity for the two wholesale cases; compare profile and business usefulness before treating clusters differently.",
      "Lập mỗi cửa hàng một dòng, mỗi lượt một cột nhãn; ghép cụm theo thành viên thay vì theo số nhãn. Lõi chung là 8/12 cụm lớn ban đầu. Kiểm tra định nghĩa và độ nhạy theo thang ở hai ca bán sỉ; so đặc điểm và ích lợi vận hành trước khi đối xử khác nhau.",
    ),
  },
  generalization: {
    title: p(
      "Separate memorization from policy drift",
      "Phân biệt học thuộc mẫu với thay đổi sau chính sách",
    ),
    case: p(
      "A complex model trained before a policy change has errors of 3%, 11% and 24% on training, a pre-policy validation month and a later post-policy test. A simple baseline reports 9%, 13% and 19% on the same splits. Some account IDs repeat across rows.",
      "Mô hình phức tạp được học trước khi đổi chính sách, sai 3%, 11% và 24% lần lượt ở tập huấn luyện, kỳ kiểm định trước thay đổi và tập kiểm tra sau thay đổi. Đối chứng đơn giản sai 9%, 13% và 19% trên cùng cách chia. Một số mã tài khoản lặp giữa các dòng.",
    ),
    task: p(
      "Make a three-period comparison. Give one check to separate repeated-account leakage from a genuine shift in the later population. Decide whether the complex model should be released now.",
      "Lập bảng so ba giai đoạn. Nêu một phép kiểm tra phân biệt lọt thông tin do mã lặp với thay đổi thật sự của nhóm kỳ sau. Quyết định có dùng ngay mô hình phức tạp không.",
    ),
    answer: p(
      "The complex model's later error is five points higher than baseline despite a better development score. Compare grouped and chronological splits, verify timestamp availability, and tabulate feature/outcome mix before and after the change. Do not retune using the test and report it as independent.",
      "Mô hình phức tạp kém đối chứng năm điểm ở kỳ sau dù kiểm định trước đó tốt hơn. So cách chia theo tài khoản và theo thời gian, kiểm tra mốc có dữ liệu, lập bảng biến và nhãn trước/sau thay đổi. Không tinh chỉnh trên tập kiểm tra rồi báo như kết quả độc lập.",
    ),
  },
  evaluation: {
    title: p(
      "Write a memo that includes alert capacity and error cost",
      "Viết đề xuất có tính giới hạn cảnh báo và chi phí lỗi",
    ),
    case: p(
      "Twenty of 100 validation cases are positive. Rule A alerts 30 and finds 15; B alerts 20 and finds 12. The baseline alerts nobody. Capacity is 22, a false alert costs 1, and a missed positive costs 3 units.",
      "Hai mươi trong 100 hồ sơ kiểm định thuộc lớp dương. A báo 30 và tìm đúng 15; B báo 20 và tìm đúng 12. Đối chứng không báo. Giới hạn 22; cảnh báo nhầm tốn 1, bỏ sót tốn 3 đơn vị.",
    ),
    task: p(
      "Show both confusion matrices and costs, then identify the feasible choice. Explain what contributes to workload, and what to reevaluate if prevalence shifts.",
      "Lập hai ma trận và hai chi phí, rồi xác định phương án khả thi. Giải thích số việc phải xem gồm những ca nào và cần kiểm định lại gì nếu tỷ lệ ca dương thay đổi.",
    ),
    answer: p(
      "A has (TP,FP,FN,TN)=(15,15,5,65), cost 30, but exceeds 22. B has (12,8,8,72), cost 32 and workload 20. No-alert costs 60. B is the lowest-cost feasible option here. Verify future alert count, precision and recall on fresh labeled data.",
      "A có (đúng dương; nhầm; bỏ sót; đúng âm)=(15;15;5;65), tốn 30 nhưng vượt giới hạn. B có (12;8;8;72), tốn 32 và cần xem 20. Không cảnh báo tốn 60. B có chi phí thấp nhất trong các phương án khả thi. Đo lại số cảnh báo, precision và recall trên dữ liệu kỳ sau có nhãn.",
    ),
  },
  web: {
    title: p(
      "Report conversion only after checking cohort completeness",
      "Chỉ báo tỷ lệ chuyển đổi sau khi kiểm tra đủ dữ liệu",
    ),
    case: p(
      "A permitted old cohort has 12 eligible sessions with seven days of follow-up, 10 observed outcomes and five known completions. A newer cohort has eight sessions, three days of follow-up and four completion rows, one of which is a duplicated event ID.",
      "Nhóm cũ được phép dùng có 12 phiên đủ điều kiện, đã theo dõi bảy ngày, biết 10 kết quả và có năm ca hoàn tất. Nhóm mới có tám phiên, theo dõi được ba ngày, có bốn dòng hoàn tất, trong đó một dòng lặp mã sự kiện.",
    ),
    task: p(
      "Draft a source record and an old-cohort dashboard with coverage and bound endpoints. Explain how to report the newer rows without comparing their incomplete window to seven days.",
      "Viết ghi chú nguồn và bảng nhóm cũ gồm độ bao phủ và hai đầu khoảng tỷ lệ. Giải thích cách báo nhóm mới mà không đem ba ngày chưa đủ so với bảy ngày.",
    ),
    answer: p(
      "Old coverage is 10/12; observed 5/10 and full-cohort bounds 5/12 to 7/12. Report three distinct completion event IDs in the newer extract; verify unique sessions before converting that to a count of completed sessions. Wait for seven days before comparing cohorts. Record consent, export version and the deduplication key.",
      "Nhóm cũ bao phủ 10/12; quan sát 5/10 và khoảng toàn nhóm 5/12 đến 7/12. Tệp mới có ba mã sự kiện hoàn tất khác nhau; kiểm tra số phiên khác nhau trước khi gọi là ba phiên hoàn tất. Đủ bảy ngày rồi mới so. Ghi quyền sử dụng, phiên bản tệp và khóa loại lặp.",
    ),
  },
  text: {
    title: p(
      "Compare two text representations with a subgroup check",
      "So hai cách biểu diễn văn bản và xem riêng nhóm dễ sai",
    ),
    case: p(
      "A word-count baseline correctly routes 36/40 straightforward tickets and 4/10 tickets with negation. A phrase model gets 34/40 and 8/10 on the same test cases. In both cases only the first message was visible at routing time.",
      "Đối chứng đếm từ phân đúng 36/40 phiếu thông thường và 4/10 phiếu có phủ định. Mô hình theo cụm từ đúng 34/40 và 8/10 trên cùng tập kiểm tra. Lúc phân luồng cả hai chỉ thấy tin đầu.",
    ),
    task: p(
      "Give overall and subgroup rates, then choose a model for a service that requires at least 60% correctness in both groups. Include one failure pattern to inspect and one split rule for unchanged re-evaluation.",
      "Tính tỷ lệ đúng chung và theo nhóm, rồi chọn mô hình cho dịch vụ yêu cầu ít nhất 60% đúng ở mỗi nhóm. Nêu một kiểu lỗi cần xem và một quy tắc chia tập khi đánh giá lại.",
    ),
    answer: p(
      "The baseline is 40/50=80% overall, with 90% and 40%. The phrase model is 42/50=84%, with 85% and 80%, and passes this sample's rule. Inspect whether negations were discarded. Keep replies and copies together and test on new threads from a later period.",
      "Đối chứng đúng 40/50=80% chung, theo nhóm 90% và 40%. Mô hình cụm từ đạt 42/50=84%, theo nhóm 85% và 80%, nên đạt trên mẫu này. Kiểm tra từ phủ định có bị bỏ không. Giữ các tin trả lời và bản sao cùng phía, kiểm tra trên luồng mới kỳ sau.",
    ),
  },
};

export function miningDecisionMemoUpdates() {
  return Object.entries(memos).map(([key, memo]) => {
    const body = (lang: 0 | 1) =>
      [
        lang ? "## Hồ sơ tình huống" : "## Case file",
        memo.case[lang],
        independentPractice([memo.task, memo.answer], lang),
      ].join("\n\n");
    return {
      id: `data-mining-${key}-${key}-decision-memo`,
      title: "Decision memo: " + memo.title[0],
      titleVi: "Bản đề xuất: " + memo.title[1],
      content: body(0),
      contentVi: body(1),
      estimatedMinutes: 20,
    };
  });
}
