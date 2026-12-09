import { p } from "./module-kit";
import {
  exactly,
  shared as s,
  type EvidenceTopics,
} from "./ml-bank-evidence-types";

export const mlEvidenceModels = {
  svm: [
    (n) => ({
      context: p(
        "Rows contain (true label, decision score). Margin violations are places where label times score is less than 1, even if the class prediction is correct.",
        "Mỗi dòng có (nhãn thật, điểm quyết định). Vi phạm xảy ra khi tích nhãn và điểm nhỏ hơn 1, kể cả khi dự báo đúng lớp.",
      ),
      code: `rows = [(-1, -${2 + n}), (1, 0.5), (1, ${2 + n})]\nprint(sum(y * score < 1 for y, score in rows))`,
      ask: exactly(),
      answers: [s(1), s(0), s(2)],
    }),
    (n) => ({
      context: p(
        `Two fixed models have the same weight norm. Their sums of training hinge loss are ${2 + n} and ${4 + n}.`,
        `Hai mô hình cho sẵn có cùng độ dài vectơ hệ số. Tổng mất mát hinge trên tập huấn luyện lần lượt là ${2 + n} và ${4 + n}.`,
      ),
      ask: p(
        "How does larger C affect the objective gap?",
        "Tăng C làm chênh lệch hàm mục tiêu thay đổi thế nào?",
      ),
      answers: [
        p(
          "The first model's objective becomes smaller relative to the second's.",
          "Giá trị hàm mục tiêu của mô hình đầu nhỏ hơn tương đối so với mô hình sau.",
        ),
        p(
          "The gap shrinks because hinge loss gets less weight.",
          "Chênh lệch giảm vì mất mát hinge có trọng số thấp hơn.",
        ),
        p(
          "It reverses the order even though the norm terms still match.",
          "Nó đảo thứ tự dù phần theo độ dài vectơ vẫn bằng nhau.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "RBF similarity uses squared distance. Compare two gamma values while holding distance fixed.",
        "Độ tương tự RBF dùng bình phương khoảng cách. So hai gamma khi giữ nguyên khoảng cách.",
      ),
      code: `from math import exp\nd = ${1 + n}\nprint(exp(-0.5*d*d) > exp(-1.5*d*d))`,
      ask: exactly(),
      answers: [s("True"), s("False"), s("0.0")],
    }),
    (n) => ({
      context: p(
        `At one new point the fitted binary SVM gives a decision score of ${2 + n}. Class +1 is assigned to scores greater than or equal to zero. No probability calibration was performed.`,
        `Tại một điểm mới, SVM nhị phân cho điểm quyết định ${2 + n}. Quy tắc gán +1 khi điểm từ 0 trở lên. Chưa thực hiện hiệu chỉnh xác suất.`,
      ),
      ask: p(
        "What can be reported from that value?",
        "Có thể báo gì từ giá trị đó?",
      ),
      answers: [
        p(
          "It assigns class +1; the score is not a calibrated probability.",
          "Mô hình gán +1; điểm không phải xác suất đã hiệu chỉnh.",
        ),
        p(
          "The event probability is exactly 100% because the score exceeds 1.",
          "Xác suất sự kiện đúng bằng 100% vì điểm vượt 1.",
        ),
        p(
          "Its class cannot be assigned without applying a probability mapping.",
          "Chưa thể gán nhãn nếu chưa đổi điểm thành xác suất.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `A candidate SVM ranks ${100 + n} held-out records well. A proposed algorithm fits a probability mapping on those same held-out outcomes and would report Brier immediately on them.`,
        `Một SVM xếp hạng khá tốt ${100 + n} hồ sơ kiểm tra. Có đề xuất dùng ngay các nhãn đó để ước lượng hàm đổi điểm thành xác suất rồi báo Brier trên chính chúng.`,
      ),
      ask: p(
        "What change produces a genuinely held-out probability score?",
        "Sửa thế nào để điểm xác suất thật sự nằm ngoài mẫu?",
      ),
      answers: [
        p(
          "Fit the probability mapping using separate calibration data, then score the frozen mapping on untouched cases.",
          "Ước lượng hàm hiệu chỉnh bằng dữ liệu riêng rồi chấm hàm đã chốt trên hồ sơ chưa dùng.",
        ),
        p(
          "Sort the same held-out rows by score before fitting and scoring the mapping.",
          "Sắp lại các dòng kiểm tra theo điểm trước khi dùng chúng để vừa ước lượng vừa chấm.",
        ),
        p(
          "Use the rank instead of probability in the Brier calculation.",
          "Dùng thứ hạng thay xác suất khi tính Brier.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `The fitted RBF model used amounts measured in millions. A new feed multiplies the numerical amount by ${10 + n} but leaves every other feature and gamma unchanged.`,
        `RBF đã được huấn luyện với tiền tính theo triệu. Nguồn mới nhân giá trị số của cột tiền với ${10 + n}, nhưng giữ các biến khác và gamma.`,
      ),
      ask: p(
        "What is the issue and appropriate first action?",
        "Vấn đề là gì và cần làm gì trước?",
      ),
      answers: [
        p(
          "Distances may change; convert the feed to the units expected by the training pipeline.",
          "Khoảng cách có thể đổi; đưa dữ liệu về đơn vị quy trình huấn luyện yêu cầu.",
        ),
        p(
          "No issue, because RBF ignores feature scale.",
          "Không có vấn đề vì RBF không xét thang đo.",
        ),
        p(
          "Multiply gamma the same way without checking the other dimensions.",
          "Nhân gamma cùng mức mà không kiểm tra các chiều còn lại.",
        ),
      ],
    }),
  ],
  trees: [
    (n) => ({
      context: p(
        "A split sends equality to the left. Rows contain (predictor, cost in million VND).",
        "Giá trị bằng ngưỡng đi sang trái. Mỗi dòng có (biến đầu vào, chi phí tính theo triệu đồng).",
      ),
      code: `rows = [(1, 8), (2, ${10 + 2 * n}), (3, 20)]\nleaf = [cost for x,cost in rows if x <= 2]\nprint(sum(leaf) // len(leaf))`,
      ask: exactly(),
      answers: [s(9 + n), s(8), s(10 + 2 * n)],
    }),
    (n) => ({
      context: p(
        `For a proposed threshold, the smaller leaf has ${1 + n} training cases. The configured minimum per leaf is ${2 + n}.`,
        `Tại một ngưỡng đề xuất, lá nhỏ có ${1 + n} hồ sơ huấn luyện. Thiết lập yêu cầu ít nhất ${2 + n} hồ sơ mỗi lá.`,
      ),
      ask: p(
        "Should the threshold compete with eligible thresholds on training loss?",
        "Có nên đưa ngưỡng này vào so sai số với các ngưỡng hợp lệ không?",
      ),
      answers: [
        p(
          "No; it violates the stated minimum child size.",
          "Không; một nút con không đủ số hồ sơ tối thiểu.",
        ),
        p(
          "Yes; a pure small leaf always overrides the minimum.",
          "Có; lá ít hồ sơ mà thuần nhãn luôn được bỏ qua giới hạn.",
        ),
        p(
          "Yes; only the sum of both child sizes matters.",
          "Có; chỉ cần xét tổng số hồ sơ hai nút con.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "Risk is in percentage points for both models. Alpha charges the same amount per leaf.",
        "Sai số của hai cây đều tính theo điểm phần trăm. Alpha phạt mỗi lá cùng số điểm.",
      ),
      code: `full = ${3 + n} + 4*4\nsmall = ${7 + n} + 4*2\nprint(full, small)`,
      ask: exactly(
        p(
          "Order: full tree, smaller tree.",
          "Thứ tự: cây đầy đủ, cây nhỏ hơn.",
        ),
      ),
      answers: [
        s(`${19 + n} ${15 + n}`),
        s(`${3 + n} ${7 + n}`),
        s(`${15 + n} ${19 + n}`),
      ],
    }),
    (n) => ({
      context: p(
        `A leaf contained ${3 + n} training events in ${3 + n} training rows. A later labeled audit contains four rows in that leaf, with one event.`,
        `Một lá có ${3 + n} sự kiện trên đúng ${3 + n} dòng huấn luyện. Đợt kiểm tra có nhãn đưa bốn hồ sơ vào lá đó, trong đó có một sự kiện.`,
      ),
      ask: p("Which report is defensible?", "Cách báo nào đúng với dữ liệu?"),
      answers: [
        p(
          "Show both counts and rates; the pure training leaf did not stay pure.",
          "Báo cả số lượng và tỷ lệ ở hai giai đoạn; lá thuần lúc huấn luyện không còn thuần.",
        ),
        p(
          "Report 100% event probability unchanged for later records.",
          "Tiếp tục báo mọi hồ sơ sau có xác suất sự kiện 100%.",
        ),
        p(
          "Replace the training leaf with the later rate and label the same audit an independent test of that replacement.",
          "Dùng tỷ lệ đợt sau thay cây rồi gọi chính đợt đó là kiểm tra độc lập của bản thay thế.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `The large leaf has ${90 + n} records, loss 0.10 per record. The small leaf has 10 records, loss 0.30 per record. The developer uses (0.10+0.30)/2 for the combined mean.`,
        `Lá lớn có ${90 + n} hồ sơ, sai số bình quân 0,10. Lá nhỏ có 10 hồ sơ, bình quân 0,30. Mã lấy (0,10+0,30)/2 cho sai số chung.`,
      ),
      ask: p(
        "Which formula fixes the weighting?",
        "Biểu thức nào sửa đúng trọng số?",
      ),
      answers: [
        s(`(${90 + n} * 0.10 + 10 * 0.30) / ${100 + n}`),
        s(`(${90 + n} * 0.30 + 10 * 0.10) / ${100 + n}`),
        s(`(0.10 + 0.30) / ${100 + n}`),
      ],
    }),
    (n) => ({
      context: p(
        `On identical validation rows, a three-leaf tree and a ${5 + n}-leaf tree have equal error. Their training errors differ. The selection policy is lowest validation error, then fewest leaves.`,
        `Trên cùng tập xác thực, cây ba lá và cây ${5 + n} lá có sai số bằng nhau. Sai số huấn luyện khác nhau. Quy tắc chọn: sai số xác thực thấp nhất, nếu hòa thì ít lá nhất.`,
      ),
      ask: p(
        "What should be frozen before the final test?",
        "Nên chốt cây nào trước khi kiểm tra cuối?",
      ),
      answers: [
        p(
          "Freeze the three-leaf tree according to the declared tie rule.",
          "Chốt cây ba lá theo quy tắc xử lý hòa đã nêu.",
        ),
        p(
          "Always freeze the deeper tree if it has lower training error.",
          "Luôn chốt cây sâu hơn nếu có sai số huấn luyện thấp hơn.",
        ),
        p(
          "Use the final test outcomes to break the tie and then report that test as untouched.",
          "Dùng nhãn kiểm tra cuối để phá hòa rồi gọi đó là tập chưa dùng.",
        ),
      ],
    }),
  ],
  ensembles: [
    (n) => ({
      context: p(
        "A bootstrap sample repeats some IDs. The out-of-bag IDs are absent from the full list of IDs sampled by this tree.",
        "Mẫu bootstrap có thể lặp mã hồ sơ. Hồ sơ nằm ngoài mẫu là hồ sơ không xuất hiện lần nào trong mẫu của cây này.",
      ),
      code: `all_ids = [${4 * n + 1}, ${4 * n + 2}, ${4 * n + 3}, ${4 * n + 4}]\nseen = [${4 * n + 1}, ${4 * n + 1}, ${4 * n + 3}]\nprint([key for key in all_ids if key not in seen])`,
      ask: exactly(),
      answers: [
        s(`[${4 * n + 2}, ${4 * n + 4}]`),
        s(`[${4 * n + 1}, ${4 * n + 3}]`),
        s(`[${4 * n + 2}]`),
      ],
    }),
    (n) => ({
      context: p(
        `At a node an eligible feature has gain ${5 + n}, another zero. A third feature with gain ${8 + n} was not drawn into the candidate set. The rule chooses the largest eligible positive gain.`,
        `Tại một nút, một biến được xét làm giảm ${5 + n} đơn vị, một biến khác giảm 0. Biến thứ ba giảm ${8 + n} nhưng không nằm trong nhóm được rút. Quy tắc chọn mức giảm dương lớn nhất trong nhóm.`,
      ),
      ask: p(
        "Which split is evaluated as best at this node?",
        "Điểm chia nào được đánh giá tốt nhất tại nút này?",
      ),
      answers: [
        p(
          `The eligible one with gain ${5 + n}.`,
          `Biến được xét có mức giảm ${5 + n}.`,
        ),
        p(
          `The unselected feature with gain ${8 + n}.`,
          `Biến không được rút nhưng giảm ${8 + n}.`,
        ),
        p(
          "No split, because at least one eligible feature has zero gain.",
          "Không chia vì có ít nhất một biến được xét giảm 0.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Of ${21 + n} trees, exactly three meet the rule for predicting an out-of-bag row. Only the three eligible labels are listed.`,
        `Trong ${21 + n} cây, đúng ba cây được phép dự báo ngoài mẫu cho một hồ sơ. Danh sách chỉ gồm nhãn của ba cây hợp lệ.`,
      ),
      code: "votes = [0, 1, 1]\nprint(sum(votes), len(votes), int(2*sum(votes) > len(votes)))",
      ask: exactly(),
      answers: [s("2 3 1"), s(`2 ${21 + n} 0`), s("1 3 0")],
    }),
    (n) => ({
      context: p(
        `All ${12 + n} trees make the same false alert on case A. Adding more identical predictions is the only proposed change.`,
        `Cả ${12 + n} cây đều báo động nhầm ở hồ sơ A. Đề xuất duy nhất là thêm các dự báo giống hệt.`,
      ),
      ask: p(
        "Does hard majority voting fix that error?",
        "Bỏ phiếu đa số có sửa lỗi đó không?",
      ),
      answers: [
        p(
          "No; the added predictions repeat the same error.",
          "Không; các dự báo thêm vào lặp lại cùng lỗi.",
        ),
        p(
          "Yes; increasing the number of trees automatically corrects common errors.",
          "Có; tăng số cây tự động sửa lỗi chung.",
        ),
        p(
          "Yes; a unanimous positive vote counts as a negative prediction.",
          "Có; mọi cây bỏ phiếu dương sẽ cho nhãn âm.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `On ${40 + n} held-out rows, shuffling feature A alone or B alone barely changes the score. Shuffling A and B together with the same permutation drops the score sharply. A and B record closely related measures.`,
        `Trên ${40 + n} dòng kiểm tra, xáo riêng A hoặc B gần như không làm đổi điểm. Xáo cả hai bằng cùng một hoán vị làm điểm giảm mạnh. A và B ghi hai đại lượng gần giống nhau.`,
      ),
      ask: p(
        "What does this comparison support?",
        "So sánh này ủng hộ kết luận gì?",
      ),
      answers: [
        p(
          "The model depends on information shared by the pair under this test; the result is not causal.",
          "Trong phép thử này, mô hình dựa vào thông tin chung của hai biến; không thể suy ra nhân quả.",
        ),
        p(
          "Both features are useless because their individual drops are small.",
          "Cả hai biến vô ích vì độ giảm riêng nhỏ.",
        ),
        p(
          "Changing either recorded value in the real world must change the outcome by the measured amount.",
          "Thay một trong hai giá trị ngoài đời chắc chắn làm kết quả thực tế đổi đúng lượng đã đo.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `A forest has ${25 + n} trees. A training row is out of bag for a tree, but another row of the same customer is in that tree's bootstrap sample. The target deployment is completely new customers.`,
        `Rừng có ${25 + n} cây. Một dòng nằm ngoài mẫu của một cây, nhưng một dòng khác cùng khách lại nằm trong mẫu bootstrap của cây đó. Mục tiêu triển khai là khách hoàn toàn mới.`,
      ),
      ask: p(
        "What additional evaluation is needed?",
        "Cần bổ sung đánh giá nào?",
      ),
      answers: [
        p(
          "Evaluate on customer groups held out from fitting and preprocessing.",
          "Đánh giá trên các nhóm khách không dùng để huấn luyện hay tiền xử lý.",
        ),
        p(
          "Use out-of-bag accuracy alone as proof for unseen customers.",
          "Dùng riêng độ chính xác ngoài mẫu bootstrap làm bằng chứng cho khách mới.",
        ),
        p(
          "Copy every customer's rows across both sets to equalize counts.",
          "Chép các dòng của cùng khách sang cả hai tập để cân bằng số lượng.",
        ),
      ],
    }),
  ],
} satisfies EvidenceTopics;
