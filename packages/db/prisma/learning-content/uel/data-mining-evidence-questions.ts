import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import type { Text } from "./types";

type EvidenceCase = {
  inputs: Text;
  questions: readonly { ask: Text; choices: readonly [Text, Text, Text] }[];
};
const p = (en: string, vi: string): Text => [en, vi];

const cases: Record<string, EvidenceCase> = {
  workflow: {
    inputs: p(
      "At 09:00, order L has two lines priced 70 and 80 thousand VND; M has one line at 130; N has three lines at 30 each. A cancellation of L is first logged at 09:10. The decision was frozen at 09:00.",
      "Lúc 09:00, đơn L có hai dòng trị giá 70 và 80 nghìn đồng; M có một dòng 130; N có ba dòng, mỗi dòng 30. Đến 09:10 mới ghi nhận L bị hủy. Quyết định đã chốt lúc 09:00.",
    ),
    questions: [
      {
        ask: p(
          "Which top-two list can be reproduced using only information available at the cutoff?",
          "Danh sách hai đơn nào có thể tính lại chỉ bằng thông tin đã biết lúc chốt?",
        ),
        choices: [
          p(
            "L and M; sum amounts by order before ranking.",
            "L và M; cộng tiền theo đơn trước khi xếp hạng.",
          ),
          p(
            "M and N; remove L using its later cancellation.",
            "M và N; loại L dựa trên thông tin hủy đến sau.",
          ),
          p(
            "M and L; rank by the largest line in each order.",
            "M và L; ưu tiên theo dòng đắt nhất trong mỗi đơn.",
          ),
        ],
      },
      {
        ask: p(
          "The final label is copied onto all lines. If only N returns, which report answers the order-level question?",
          "Nhãn cuối được chép vào mọi dòng của đơn. Nếu chỉ N bị trả, báo cáo nào trả lời đúng câu hỏi theo đơn?",
        ),
        choices: [
          p(
            "One of three orders returned; count each order once.",
            "Một trong ba đơn bị trả; mỗi đơn chỉ tính một lần.",
          ),
          p(
            "Three of six orders returned, based on three flagged lines.",
            "Ba trong sáu đơn bị trả vì có ba dòng mang nhãn trả.",
          ),
          p(
            "Three of three orders returned, because N has three lines.",
            "Ba trong ba đơn bị trả vì N có ba dòng.",
          ),
        ],
      },
    ],
  },
  preparation: {
    inputs: p(
      "A training month has times 0, 3, 7, 11 and 54 minutes, plus one blank. The 54 minutes were confirmed by the original timestamps. The following month has a numeric 0 and a blank on two separate rows.",
      "Tháng huấn luyện có 0, 3, 7, 11 và 54 phút cùng một ô trống. Số 54 đã được đối chiếu với mốc giờ gốc. Tháng sau có hai dòng riêng: một số 0 và một ô trống.",
    ),
    questions: [
      {
        ask: p(
          "Use a training median to fill later blanks. Which treatment is reproducible?",
          "Điền ô trống kỳ sau bằng trung vị huấn luyện. Cách nào có thể tái lập đúng?",
        ),
        choices: [
          p(
            "Preserve 0 and 54 in training; fill the later blank with 7 and flag it.",
            "Giữ 0 và 54 trong tập huấn luyện; điền ô trống kỳ sau bằng 7 và đánh dấu.",
          ),
          p(
            "Exclude numeric zero as missing and use 9 for the later blank.",
            "Loại số 0 như ô thiếu rồi điền ô trống kỳ sau bằng 9.",
          ),
          p(
            "Use the following month's only observed value, 0.",
            "Dùng 0 vì đó là giá trị duy nhất quan sát được ở tháng sau.",
          ),
        ],
      },
      {
        ask: p(
          "Which summary of the two later rows distinguishes measured data from imputed data?",
          "Báo cáo nào về hai dòng tháng sau tách được số đo thật và số điền?",
        ),
        choices: [
          p(
            "Observed mean 0 over one measured response; filled mean 3.5 over two rows.",
            "Trung bình quan sát 0 từ một lượt đo; trung bình sau khi điền 3,5 trên hai dòng.",
          ),
          p(
            "Observed mean 3.5; two responses were measured.",
            "Trung bình quan sát 3,5; có hai lượt đo.",
          ),
          p(
            "Observed mean 7; the numeric zero is not a response.",
            "Trung bình quan sát 7 vì số 0 không tính là một lượt đo.",
          ),
        ],
      },
    ],
  },
  visualization: {
    inputs: p(
      "A scatterplot summary gives service A points (1 km,17 min), (3,13), (5,9) and service B points (6 km,44 min), (8,40), (10,36). A colleague plots all six points in one color.",
      "Biểu đồ có các điểm của dịch vụ A là (1 km; 17 phút), (3; 13), (5; 9) và của B là (6 km; 44 phút), (8; 40), (10; 36). Một đồng nghiệp vẽ cả sáu điểm cùng màu.",
    ),
    questions: [
      {
        ask: p(
          "Which conclusion is supported by plotting both services on the same scales with separate symbols?",
          "Kết luận nào được hỗ trợ khi dùng cùng thang đo nhưng ký hiệu riêng cho hai dịch vụ?",
        ),
        choices: [
          p(
            "Time falls within both services over their observed ranges; pooled differences include differences between services.",
            "Thời gian giảm theo cự ly trong khoảng quan sát của từng dịch vụ; kết quả gộp có cả chênh lệch giữa hai dịch vụ.",
          ),
          p(
            "Time rises within both services, because the farthest pooled batches are mostly slower.",
            "Thời gian tăng ở cả hai dịch vụ vì các đợt xa nhất trong hình gộp thường chậm hơn.",
          ),
          p(
            "The chart proves changing to service A at any distance will cut time.",
            "Biểu đồ chứng minh chuyển sang A ở bất kỳ cự ly nào cũng giảm thời gian.",
          ),
        ],
      },
      {
        ask: p(
          "Which extra observation would make a direct comparison at the same distance possible, without proving causality?",
          "Quan sát bổ sung nào cho phép so trực tiếp tại cùng cự ly, dù chưa chứng minh nhân quả?",
        ),
        choices: [
          p(
            "An additional A batch at 6 km, with its dispatch time recorded under the same definition.",
            "Thêm một đợt A ở 6 km và ghi thời gian xuất kho theo cùng định nghĩa.",
          ),
          p(
            "An additional B batch at 12 km with the same plotting color.",
            "Thêm một đợt B ở 12 km, dùng cùng màu.",
          ),
          p(
            "An A monthly average that combines all distances without reporting them.",
            "Thêm trung bình tháng của A gộp mọi cự ly nhưng không ghi cự ly.",
          ),
        ],
      },
    ],
  },
  features: {
    inputs: p(
      "Two standardized workload columns from training have correlation +0.6. PCA produces a sum direction and a difference direction. One future shift has standardized counts (+1,−1); another has (0,0).",
      "Hai cột khối lượng việc đã chuẩn hóa trong tập huấn luyện có tương quan +0,6. PCA cho hướng tổng và hướng hiệu. Một ca mới có hai giá trị chuẩn hóa (+1;−1); ca khác có (0;0).",
    ),
    questions: [
      {
        ask: p(
          "What share of training variation is retained by keeping only the sum direction?",
          "Giữ riêng hướng tổng thì giữ được bao nhiêu phương sai của tập huấn luyện?",
        ),
        choices: [
          p(
            "80%, because its variance is 1.6 out of 2.",
            "80%, do phương sai của hướng đó là 1,6 trên tổng 2.",
          ),
          p("60%, equal to the correlation.", "60%, bằng hệ số tương quan."),
          p(
            "100%, because the input columns were standardized.",
            "100%, vì hai cột đầu vào đã chuẩn hóa.",
          ),
        ],
      },
      {
        ask: p(
          "What would the single-component report conceal about the future shifts?",
          "Báo cáo một thành phần sẽ giấu khác biệt gì giữa hai ca?",
        ),
        choices: [
          p(
            "Both scores on the sum direction are zero, but only the first has an imbalance across columns.",
            "Cả hai có điểm trên hướng tổng bằng 0, nhưng chỉ ca đầu lệch tải giữa hai cột.",
          ),
          p(
            "It would show different sum scores even though the difference scores are equal.",
            "Nó sẽ cho điểm tổng khác nhau dù điểm hiệu giống nhau.",
          ),
          p(
            "Nothing: training explained variance guarantees no information loss for a future shift.",
            "Không mất gì: tỷ lệ phương sai ở tập huấn luyện bảo đảm ca mới không mất thông tin.",
          ),
        ],
      },
    ],
  },
  similarity: {
    inputs: p(
      "Two centers fitted earlier are C1=(2,2) and C2=(6,5). For a new area (4,5), the two dimensions use the same scale and distance is squared Euclidean. The earlier fitted groups will not be changed.",
      "Hai tâm đã chốt là C1=(2;2) và C2=(6;5). Khu vực mới (4;5) có hai biến cùng thang đo; dùng khoảng cách Euclid bình phương. Không sửa các cụm đã lập.",
    ),
    questions: [
      {
        ask: p(
          "Which assignment respects the frozen centers and explains the evidence?",
          "Cách xếp nào dùng đúng tâm đã chốt và giải thích được kết quả?",
        ),
        choices: [
          p(
            "C2 because squared distance 4 is less than 13.",
            "C2 vì khoảng cách bình phương 4 nhỏ hơn 13.",
          ),
          p(
            "C1 because the first-coordinate differences tie and the second coordinate can be ignored.",
            "C1 vì chênh lệch ở biến đầu bằng nhau nên bỏ qua biến thứ hai.",
          ),
          p(
            "Refit both centers on the new area alone before choosing.",
            "Tính lại cả hai tâm chỉ từ khu vực mới rồi mới chọn.",
          ),
        ],
      },
      {
        ask: p(
          "If the second coordinate is removed entirely, what should be reported?",
          "Nếu bỏ hẳn biến thứ hai, nên báo điều gì?",
        ),
        choices: [
          p(
            "The two distances tie; the documented tie rule is needed.",
            "Hai khoảng cách bằng nhau; phải dùng quy tắc xử lý hòa đã công bố.",
          ),
          p(
            "C2 is still strictly nearer by nine squared units.",
            "C2 vẫn gần hơn đúng chín đơn vị bình phương.",
          ),
          p(
            "C1 is strictly nearer because its ID comes first.",
            "C1 gần hơn vì mã đứng trước.",
          ),
        ],
      },
    ],
  },
  generalization: {
    inputs: p(
      "A model fit in March scores June cases. A June holdout of 10 has 3 delayed orders. Model A finds 2 delays and triggers 3 false alerts. A baseline makes no alerts. Capacity is four reviews.",
      "Mô hình huấn luyện bằng dữ liệu tháng 3 chấm hồ sơ tháng 6. Tập kiểm tra tháng 6 có 10 đơn, trong đó 3 đơn giao trễ. Mô hình A phát hiện 2 ca trễ và cảnh báo nhầm 3 đơn. Phương án đối chứng không báo đơn nào. Có thể xem tối đa bốn đơn.",
    ),
    questions: [
      {
        ask: p(
          "Can either rule already meet both the capacity limit and a requirement to find one delay?",
          "Có quy tắc nào vừa không vượt giới hạn vừa phát hiện được ít nhất một ca trễ không?",
        ),
        choices: [
          p(
            "No; A flags five, while the baseline finds none.",
            "Không; A báo năm đơn, phương án đối chứng không tìm được ca trễ.",
          ),
          p(
            "A meets capacity because only two alerts are correct.",
            "A đạt vì chỉ hai cảnh báo là đúng.",
          ),
          p(
            "The baseline finds all delays whenever it has a better accuracy.",
            "Phương án đối chứng phát hiện mọi ca trễ nếu có độ chính xác cao hơn.",
          ),
        ],
      },
      {
        ask: p(
          "How can the team evaluate a revised setting without reusing June as an untouched test?",
          "Đánh giá quy tắc chỉnh sửa thế nào để không dùng lại tháng 6 như một tập kiểm tra độc lập?",
        ),
        choices: [
          p(
            "Choose the setting on development data then test once on a fresh later cohort after outcomes mature.",
            "Chọn cấu hình trên dữ liệu phát triển, rồi kiểm tra một lần trên đợt sau chưa dùng, sau khi biết đủ kết quả.",
          ),
          p(
            "Try settings repeatedly on June and report its highest score as independent.",
            "Thử nhiều cấu hình trên tháng 6 rồi báo điểm cao nhất như số liệu độc lập.",
          ),
          p(
            "Fit missing-value replacements using all June outcomes before evaluating June.",
            "Dùng toàn bộ kết quả tháng 6 để xác định giá trị điền rồi đánh giá chính tháng 6.",
          ),
        ],
      },
    ],
  },
  evaluation: {
    inputs: p(
      "On 20 validation orders, four actually return. Rule A flags five and catches three of those four. Rule B flags three and catches two. Staffing allows at most four reviews.",
      "Trong 20 đơn kiểm định, bốn đơn thực tế bị trả. Quy tắc A báo năm đơn và tìm đúng ba trong bốn. Quy tắc B báo ba đơn và tìm đúng hai. Nhân viên chỉ xem được tối đa bốn đơn.",
    ),
    questions: [
      {
        ask: p(
          "Which rule is feasible, and how much of the return group does it find?",
          "Quy tắc nào không vượt giới hạn và phát hiện được bao nhiêu phần đơn trả?",
        ),
        choices: [
          p("B; three reviews and recall 2/4.", "B; xem ba đơn, recall 2/4."),
          p(
            "A; it needs only three reviews because its other alerts are false.",
            "A; chỉ phải xem ba đơn vì các cảnh báo khác là nhầm.",
          ),
          p("B; three reviews and recall 2/3.", "B; xem ba đơn, recall 2/3."),
        ],
      },
      {
        ask: p(
          "If staffing rises to five, which rule finds more returns and what happens to precision?",
          "Nếu có thể xem năm đơn, quy tắc nào phát hiện nhiều đơn trả hơn và precision đổi thế nào?",
        ),
        choices: [
          p(
            "A finds three instead of two; precision decreases from 2/3 to 3/5.",
            "A phát hiện ba thay vì hai; precision giảm từ 2/3 xuống 3/5.",
          ),
          p(
            "A finds three instead of two; precision rises from 2/4 to 3/4.",
            "A phát hiện ba thay vì hai; precision tăng từ 2/4 lên 3/4.",
          ),
          p(
            "B still finds more because fewer orders are reviewed.",
            "B vẫn phát hiện nhiều hơn vì xem ít đơn hơn.",
          ),
        ],
      },
    ],
  },
  web: {
    inputs: p(
      "A permissioned export contains eight eligible sessions per channel. Web has all eight outcomes and four completions. App has four known outcomes and three completions; four outcomes are missing.",
      "Tệp được phép sử dụng có tám phiên đủ điều kiện mỗi kênh. Web biết đủ tám kết quả, bốn hoàn tất. Ứng dụng biết bốn kết quả, trong đó ba hoàn tất; còn thiếu bốn kết quả.",
    ),
    questions: [
      {
        ask: p(
          "What can be reported for app without turning unknown outcomes into failures?",
          "Báo được những gì về ứng dụng mà không đổi ca chưa biết thành thất bại?",
        ),
        choices: [
          p(
            "50% coverage, 75% observed completion, and full-cohort bounds of 3/8 to 7/8.",
            "Bao phủ 50%, hoàn tất quan sát 75%, khoảng toàn nhóm từ 3/8 đến 7/8.",
          ),
          p(
            "100% coverage and 3/8 completion because blanks are confirmed failures.",
            "Bao phủ 100% và hoàn tất 3/8 vì ô trống là thất bại.",
          ),
          p(
            "50% coverage and a known full-cohort completion rate of 75%.",
            "Bao phủ 50% và biết tỷ lệ của cả nhóm chính xác là 75%.",
          ),
        ],
      },
      {
        ask: p(
          "What is the smallest number of recovered app completions needed to guarantee its full-cohort rate is strictly above web?",
          "Phải khôi phục thêm ít nhất bao nhiêu ca ứng dụng hoàn tất để chắc chắn tỷ lệ cả nhóm cao hơn web?",
        ),
        choices: [
          p(
            "Two; at least 5/8 would then be confirmed completions.",
            "Hai; lúc đó đã xác nhận ít nhất 5/8 phiên hoàn tất.",
          ),
          p(
            "One; 4/8 is already strictly above the web rate.",
            "Một; 4/8 đã cao hơn hẳn web.",
          ),
          p(
            "None; the observed 75% already guarantees the rank.",
            "Không cần; 75% quan sát đã xác lập thứ hạng.",
          ),
        ],
      },
    ],
  },
  text: {
    inputs: p(
      "There are eight training tickets. Token refund appears in two tickets, delay in four, and hello in all eight. In a new ticket, refund appears once, delay twice, and hello four times. Use raw counts and IDF=LN(N/DF).",
      "Có tám phiếu huấn luyện. Từ refund xuất hiện ở hai phiếu, delay ở bốn phiếu và hello ở cả tám. Trong phiếu mới, refund xuất hiện một lần, delay hai lần và hello bốn lần. Dùng số đếm và IDF=LN(N/DF).",
    ),
    questions: [
      {
        ask: p(
          "Which ranking follows the weighting rule?",
          "Xếp hạng nào đúng theo cách tính trọng số?",
        ),
        choices: [
          p(
            "Refund and delay tie; hello has zero weight.",
            "Refund và delay bằng nhau; hello có trọng số bằng 0.",
          ),
          p(
            "Hello ranks first because it occurs four times in the new ticket.",
            "Hello đứng đầu vì xuất hiện bốn lần trong phiếu mới.",
          ),
          p(
            "Refund must be higher because it is rarer in training.",
            "Refund chắc chắn cao hơn vì hiếm hơn trong tập huấn luyện.",
          ),
        ],
      },
      {
        ask: p(
          "The ticket also has an unseen token. What preserves a valid evaluation on a fixed vocabulary?",
          "Phiếu có thêm một từ chưa gặp. Làm gì để giữ đánh giá hợp lệ với danh sách từ cố định?",
        ),
        choices: [
          p(
            "Leave it out of the fixed vector and track out-of-vocabulary frequency separately.",
            "Không đưa từ đó vào véc-tơ cố định và theo dõi riêng tần suất từ ngoài danh sách.",
          ),
          p(
            "Add the evaluation ticket to training and recalculate IDF before reporting test quality.",
            "Thêm phiếu kiểm tra vào tập huấn luyện và tính lại IDF trước khi báo chất lượng.",
          ),
          p(
            "Assign it an infinite weight and compare the raw scores.",
            "Gán trọng số vô hạn rồi so sánh điểm thô.",
          ),
        ],
      },
    ],
  },
};

export function miningEvidenceQuestion(stock: BankQuestion, index: number) {
  const key = stock.poolKey?.replace(/^data-mining-/, "");
  const scenario = key && cases[key];
  const item = scenario && scenario.questions[index];
  if (
    !item ||
    !stock.poolKey ||
    stock.kind !== "SINGLE_CHOICE" ||
    stock.difficulty !== "HARD"
  )
    return;
  const position = (index + stock.poolKey.length) % 3;
  const choices = [
    ...item.choices.slice(3 - position),
    ...item.choices.slice(0, 3 - position),
  ];
  return {
    prompt: scenario.inputs[0] + "\n\n" + item.ask[0],
    promptVi: scenario.inputs[1] + "\n\n" + item.ask[1],
    definition: { options: choices.map(([en]) => en), correct: [position] },
    definitionVi: { options: choices.map(([, vi]) => vi), correct: [position] },
  };
}
