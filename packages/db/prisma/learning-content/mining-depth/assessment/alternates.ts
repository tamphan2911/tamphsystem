import { applications } from "./applications";
import { foundations } from "./foundations";
import { models } from "./models";
import {
  chart,
  one,
  pick,
  same as s,
  t,
  table,
  two,
  type CaseFamily,
} from "./model";

const primary = [...foundations, ...models, ...applications];
const alternate = (
  key: string,
  build: CaseFamily["build"],
  lessons?: CaseFamily["lessons"],
): CaseFamily => ({
  ...primary.find((family) => family.key === key)!,
  ...(lessons ? { lessons } : {}),
  build,
});

export const alternates = [
  alternate("workflow", (n) => {
    const a = pick(n, [42, 44, 47, 49, 51]);
    const b = pick(Math.floor(n / 5), [38, 40, 41, 43, 45]);
    const pass = a - b >= 5;
    return {
      context: t(
        "After exploring April, a retailer froze a rule: investigate category A only if its May cancellation rate exceeds B by at least five percentage points. Each category had 100 eligible May orders. Predictions at checkout may use checkout data only.",
        "Sau khi khám phá tháng 4, nhà bán lẻ chốt quy tắc: chỉ điều tra nhóm A nếu tỷ lệ hủy tháng 5 cao hơn B ít nhất năm điểm phần trăm. Mỗi nhóm có 100 đơn tháng 5 đủ điều kiện. Dự báo lúc thanh toán chỉ dùng dữ liệu đã có khi đó.",
      ),
      evidence: chart(
        "bars",
        t("Verified May cancellation rates", "Tỷ lệ hủy tháng 5 đã xác minh"),
        t("Category", "Nhóm"),
        t("Canceled (%)", "Hủy (%)"),
        [s("A"), s("B")],
        [[t("May", "Tháng 5"), [a, b]]],
      ),
      items: [
        one(
          t(
            "Which rows belong in the denominator for category A?",
            "Mẫu số tỷ lệ của nhóm A gồm những đơn nào?",
          ),
          t(
            "All eligible May orders in A.",
            "Mọi đơn tháng 5 đủ điều kiện của A.",
          ),
          t(
            "All eligible orders in both categories.",
            "Mọi đơn đủ điều kiện ở cả hai nhóm.",
          ),
          t("Only the canceled orders in A.", "Chỉ các đơn đã hủy trong A."),
          t(
            "A category rate is conditional on membership in that category.",
            "Tỷ lệ của một nhóm tính trong phạm vi nhóm đó.",
          ),
        ),
        two(
          t(
            "Which two statements correctly describe the verification?",
            "Hai nhận định nào mô tả đúng bước kiểm chứng?",
          ),
          t(
            "April supplied the candidate pattern.",
            "Tháng 4 gợi ra mẫu cần kiểm tra.",
          ),
          t(
            "May tests the comparison specified before it was opened.",
            "Tháng 5 kiểm tra phép so đã chốt trước khi mở dữ liệu.",
          ),
          t(
            "May can be reused as independent evidence after selecting a new threshold from it.",
            "Sau khi dùng tháng 5 chọn ngưỡng mới, vẫn có thể dùng lại làm bằng chứng độc lập.",
          ),
          t(
            "Discovery and verification need not name a comparator.",
            "Khám phá và kiểm chứng không cần chỉ rõ nhóm đối chiếu.",
          ),
          t(
            "A predeclared test separates discovery and verification.",
            "Quy tắc chốt trước giúp tách khám phá khỏi kiểm chứng.",
          ),
        ),
        two(
          t(
            "If the team later ranks orders at checkout, which two timing statements apply?",
            "Nếu sau này xếp hạng đơn lúc thanh toán, hai nhận định nào đúng về thời điểm?",
          ),
          t(
            "A category known at checkout can be used.",
            "Có thể dùng danh mục đã biết khi thanh toán.",
          ),
          t(
            "A later cancellation can be a target for validation.",
            "Việc hủy sau đó có thể làm biến đích để xác thực.",
          ),
          t(
            "Use the later cancellation as an input at checkout.",
            "Dùng việc hủy sau đó làm đầu vào lúc thanh toán.",
          ),
          t(
            "Backdated values are always safe regardless of when uploaded.",
            "Giá trị được ghi lùi ngày luôn dùng được bất kể lúc tải lên.",
          ),
          t(
            "An outcome and a predictor serve different roles at the cutoff.",
            "Kết quả và biến dự báo có vai trò khác nhau tại mốc chốt.",
          ),
        ),
        one(
          t(
            "Apply the frozen rule. What follows?",
            "Áp dụng quy tắc đã chốt. Kết luận nào đúng?",
          ),
          pass
            ? t(
                "Investigate A: the May gap reaches the five-point threshold, without proving a cause.",
                "Điều tra A: chênh lệch tháng 5 đạt ngưỡng năm điểm nhưng chưa chứng minh nguyên nhân.",
              )
            : t(
                "Do not trigger the rule: the May gap is below five points.",
                "Không kích hoạt quy tắc: chênh lệch tháng 5 dưới năm điểm.",
              ),
          pass
            ? t(
                "Do not trigger the rule, because no gap can be verified outside April.",
                "Không kích hoạt vì ngoài tháng 4 không thể kiểm chứng chênh lệch.",
              )
            : t(
                "Investigate A because any positive gap meets the original rule.",
                "Điều tra A vì chênh lệch dương nào cũng đạt quy tắc ban đầu.",
              ),
          t(
            "May proves category membership caused cancellations.",
            "Tháng 5 chứng minh thuộc nhóm là nguyên nhân hủy.",
          ),
          t(
            `The observed gap is ${a - b} percentage points; compare it with the frozen threshold.`,
            `Chênh lệch là ${a - b} điểm phần trăm; so số đó với ngưỡng đã chốt.`,
          ),
        ),
      ],
    };
  }),
  alternate("preparation", (n) => {
    const a = pick(n, [22, 24, 26, 28, 30]);
    const b = pick(Math.floor(n / 5), [31, 33, 35, 37, 39]);
    return {
      context: t(
        "A warehouse records daily package counts before a forecast. Day 2 was a planned closure; day 4's file did not arrive. The counts are already in the same unit. The training min and max are 10 and 30.",
        "Kho ghi số kiện theo ngày trước khi dự báo. Ngày 2 đóng cửa theo kế hoạch; tệp ngày 4 không đến. Số liệu cùng đơn vị. Giá trị nhỏ nhất và lớn nhất ở tập huấn luyện là 10 và 30.",
      ),
      evidence: chart(
        "lines",
        t("Daily package counts", "Số kiện theo ngày"),
        t("Day", "Ngày"),
        t("Packages", "Số kiện"),
        [s(1), s(2), s(3), s(4)],
        [[t("Recorded count", "Số ghi nhận"), [a, 0, b, null]]],
      ),
      items: [
        one(
          t(
            "What needs to be retained to verify the order of observations if sources use different time zones?",
            "Nếu nguồn dùng múi giờ khác nhau, cần giữ gì để kiểm tra thứ tự?",
          ),
          t(
            "Original timestamp and zone plus a normalized time.",
            "Thời điểm và múi giờ gốc, kèm thời điểm đã quy đổi.",
          ),
          t(
            "Only the displayed local clock time.",
            "Chỉ giờ địa phương đang hiển thị.",
          ),
          t(
            "Only the source row number.",
            "Chỉ số thứ tự dòng trong tệp nguồn.",
          ),
          t(
            "Convert to a common time standard without discarding the evidence used to convert.",
            "Đưa về mốc thời gian chung nhưng không bỏ dữ liệu dùng để quy đổi.",
          ),
        ),
        two(
          t(
            "Which two statements read days 2 and 4 correctly?",
            "Hai nhận định nào đọc đúng ngày 2 và ngày 4?",
          ),
          t("Day 2 has a verified zero.", "Ngày 2 có số 0 đã xác minh."),
          t(
            "Day 4 is unobserved, not zero.",
            "Ngày 4 chưa quan sát, không phải 0.",
          ),
          t(
            "Both are missing because neither has positive volume.",
            "Cả hai đều thiếu vì không ngày nào có số dương.",
          ),
          t(
            "Day 4 proves the warehouse closed.",
            "Ngày 4 chứng minh kho đóng cửa.",
          ),
          t(
            "A recorded zero is a value, not a missing report.",
            "Số 0 ghi nhận là dữ liệu, không phải thiếu báo cáo.",
          ),
        ),
        two(
          t(
            "What explains the min–max scaled value for day 3?",
            "Điều gì giải thích giá trị min–max ở ngày 3?",
          ),
          t(
            "Use (count − 10) / 20 with the training reference.",
            "Dùng (số kiện − 10) / 20 với mốc huấn luyện.",
          ),
          t(
            "A result above one is consistent with the observation exceeding the old maximum.",
            "Kết quả hơn 1 phù hợp với việc số quan sát vượt mức cao nhất cũ.",
          ),
          t(
            "A value above one proves the count was measured in the wrong unit.",
            "Giá trị hơn 1 chứng minh số kiện sai đơn vị.",
          ),
          t(
            "Refit the minimum and maximum on these days before comparing them.",
            "Tính lại hai mốc trên các ngày này trước khi so.",
          ),
          t(
            "An out-of-range scaled observation can be legitimate.",
            "Quan sát đổi thang vượt khoảng vẫn có thể hợp lệ.",
          ),
        ),
        one(
          t(
            "What can you compute for day 3 relative to day 2?",
            "Có thể tính gì cho ngày 3 so với ngày 2?",
          ),
          t(
            `An increase of ${b} packages, but no percentage growth from zero.`,
            `Tăng ${b} kiện nhưng không tính được tăng trưởng phần trăm từ 0.`,
          ),
          t(
            "Both changes are missing because day 4 is missing.",
            "Cả hai phép tính đều thiếu vì ngày 4 thiếu.",
          ),
          t(
            "Percentage growth can be reported by substituting one for the earlier zero without disclosure.",
            "Có thể báo tăng trưởng phần trăm bằng cách thay 0 kỳ trước bằng 1 mà không nói rõ.",
          ),
          t(
            "The absolute difference uses two observed days; growth also needs a nonzero base.",
            "Lấy hiệu dùng hai ngày quan sát; tính tăng trưởng còn cần mốc khác 0.",
          ),
        ),
      ],
    };
  }),
  alternate(
    "visualization",
    (n) => {
      const c1 = pick(n, [8, 10, 12, 14, 16]);
      const c2 = pick(Math.floor(n / 5), [13, 15, 17, 19, 21]);
      const d1 = c1 / 5;
      const d2 = c2 / 15;
      return {
        context: t(
          "A delivery team charts waiting times in two unequal intervals. The horizontal axis is in minutes and the vertical axis is frequency density (deliveries per minute).",
          "Nhóm giao hàng biểu diễn thời gian chờ theo hai khoảng không đều. Trục ngang tính bằng phút, trục đứng là mật độ tần số (lượt giao trên mỗi phút).",
        ),
        evidence: chart(
          "bars",
          t(
            "Distribution of delivery delays",
            "Phân bố thời gian chờ giao hàng",
          ),
          t("Waiting time (minutes)", "Thời gian chờ (phút)"),
          t("Deliveries per minute", "Lượt giao trên mỗi phút"),
          [s("[0, 5)"), s("[5, 20)")],
          [[t("Density", "Mật độ"), [d1, d2]]],
          [0, 5, 20],
        ),
        items: [
          one(
            t(
              "Which encoding can preserve the quantitative intervals and their widths?",
              "Cách biểu diễn nào giữ được các khoảng số và độ rộng?",
            ),
            t(
              "Touching rectangles scaled to the numerical intervals.",
              "Các hình chữ nhật liền nhau, có độ rộng đúng thang số.",
            ),
            t(
              "Equal-width categories with no numerical horizontal scale.",
              "Các nhóm rộng bằng nhau, không có thang số ngang.",
            ),
            t(
              "One bar for total deliveries regardless of delay.",
              "Một cột tổng số lượt, không xét thời gian chờ.",
            ),
            t(
              "A histogram preserves interval width on the numerical axis.",
              "Histogram giữ độ rộng của khoảng trên trục số.",
            ),
          ),
          two(
            t(
              "What two checks correctly read density?",
              "Hai cách kiểm tra nào đọc đúng mật độ?",
            ),
            t(
              "Multiply height by width to recover the count in each interval.",
              "Nhân chiều cao với độ rộng để suy ra số lượt của mỗi khoảng.",
            ),
            t(
              "An observation exactly at 5 goes into the second interval.",
              "Quan sát đúng 5 thuộc khoảng thứ hai.",
            ),
            t(
              "Add the heights to obtain the total counts.",
              "Cộng chiều cao để ra tổng số lượt.",
            ),
            t(
              "Intervals [0, 5) and [5, 20) both include 5.",
              "Cả [0, 5) và [5, 20) đều chứa 5.",
            ),
            t(
              "Area carries count and half-open intervals avoid double counting.",
              "Diện tích mang số lượt; khoảng nửa kín tránh đếm hai lần.",
            ),
          ),
          two(
            t(
              "To plot workload versus delay, which two checks matter?",
              "Khi vẽ tải công việc với thời gian chờ, hai điều nào cần kiểm tra?",
            ),
            t(
              "Pair both measurements on the same observation unit.",
              "Ghép hai số đo trên cùng đơn vị quan sát.",
            ),
            t(
              "Examine pooled and grouped patterns on the same axes when service types differ.",
              "Xem dữ liệu gộp và theo nhóm trên cùng hệ trục nếu loại dịch vụ khác nhau.",
            ),
            t(
              "Independently sort the two columns before pairing them.",
              "Sắp xếp riêng hai cột trước khi ghép.",
            ),
            t(
              "Read a slope as proof of what will happen if workload is changed.",
              "Coi độ dốc là bằng chứng về tác động của việc đổi tải.",
            ),
            t(
              "Pairing and grouping matter; scatterplots do not by themselves identify a causal effect.",
              "Ghép cặp và chia nhóm có ý nghĩa; đồ thị không tự xác định tác động nhân quả.",
            ),
          ),
          one(
            t(
              "The left bar is taller. Which statement about the number of deliveries is supported by the chart?",
              "Cột trái cao hơn. Biểu đồ ủng hộ nhận định nào về số lượt giao?",
            ),
            c1 > c2
              ? t(
                  "The left interval contains more deliveries: the area comparison supports the same ordering as height here.",
                  "Khoảng bên trái có nhiều lượt giao hơn: trong trường hợp này, so diện tích cho cùng thứ tự với so chiều cao.",
                )
              : t(
                  "The right interval contains more deliveries despite its lower height, because its bar has greater area.",
                  "Khoảng bên phải có nhiều lượt giao hơn dù cột thấp hơn, vì diện tích cột lớn hơn.",
                ),
            t(
              "The two intervals contain the same number of deliveries because they touch at 5 minutes.",
              "Hai khoảng có cùng số lượt vì chúng tiếp giáp tại mốc 5 phút.",
            ),
            t(
              "Bar height alone gives the number of deliveries, so comparing areas would answer a different question.",
              "Chỉ chiều cao đã cho số lượt giao nên so diện tích sẽ trả lời một câu hỏi khác.",
            ),
            t(
              `The underlying counts are ${c1} on the left and ${c2} on the right. Multiply each height by its own width to recover count, allowing for display rounding.`,
              `Số lượt gốc là ${c1} ở bên trái và ${c2} ở bên phải. Nhân từng chiều cao với độ rộng tương ứng để suy ra số lượt, có tính đến việc làm tròn khi hiển thị.`,
            ),
          ),
        ],
      };
    },
    ["encoding", "distribution", "scatter", "distribution"],
  ),
  alternate("generalization", (n) => {
    const a = pick(n, [14, 15, 16, 17, 18]);
    const b = pick(Math.floor(n / 5), [11, 13, 15, 19, 21]);
    return {
      context: t(
        "Two Weka trees use the same features. Both learned from earlier weeks, and the table scores them on the same later cohort. A fresh test period has not yet been opened.",
        "Hai cây Weka dùng cùng tập biến, đều học từ các tuần trước và được chấm trên cùng nhóm kỳ sau. Chưa mở dữ liệu kiểm định của kỳ mới.",
      ),
      evidence: table(
        [
          t("Tree", "Cây"),
          t("Training MAE (min)", "MAE học (phút)"),
          t("Validation MAE (min)", "MAE xác thực (phút)"),
        ],
        [
          [t("Unconstrained", "Không giới hạn thêm"), s(2), s(a)],
          [t("Larger leaves", "Yêu cầu lá lớn hơn"), s(7), s(b)],
        ],
      ),
      items: [
        one(
          t(
            "Which column supports choosing a candidate for the fresh test?",
            "Cột nào hỗ trợ chọn phương án cho tập kiểm định mới?",
          ),
          t(
            "Validation MAE on the common later cohort.",
            "MAE xác thực trên cùng nhóm kỳ sau.",
          ),
          t(
            "Training MAE alone, regardless of validation.",
            "Chỉ MAE huấn luyện, bất kể xác thực.",
          ),
          t(
            "Either column, if selected separately for each tree.",
            "Cột nào cũng được nếu chọn riêng cho từng cây.",
          ),
          t(
            "Compare candidates on the same held-out validation conditions.",
            "So hai phương án theo cùng điều kiện xác thực.",
          ),
        ),
        two(
          t(
            "Which two chronological safeguards apply?",
            "Hai biện pháp nào bảo vệ phép kiểm tra theo thời gian?",
          ),
          t(
            "Keep the fresh test unopened until the settings are fixed.",
            "Chưa mở tập kiểm định mới cho đến khi chốt thiết lập.",
          ),
          t(
            "Make sure training labels were observable before the training cutoff.",
            "Bảo đảm đã quan sát được nhãn huấn luyện trước mốc chốt.",
          ),
          t(
            "Tune model settings on the upcoming test.",
            "Chỉnh mô hình bằng tập kiểm định sắp tới.",
          ),
          t(
            "Choose validation rows using knowledge of the errors on the test.",
            "Chọn dòng xác thực dựa vào lỗi trên tập kiểm định.",
          ),
          t(
            "A split is a boundary on data use, including label availability.",
            "Cách chia giới hạn dữ liệu được phép dùng, kể cả thời điểm có nhãn.",
          ),
        ),
        two(
          t(
            "What two interpretations of the tree constraint are correct?",
            "Hai diễn giải nào đúng về ràng buộc của cây?",
          ),
          t(
            "Larger minimum leaves limit splitting off very small groups.",
            "Lá tối thiểu lớn hơn hạn chế tách thành nhóm quá nhỏ.",
          ),
          t(
            "A constraint can remove noise or erase useful local structure.",
            "Ràng buộc có thể giảm nhiễu hoặc làm mất cấu trúc cục bộ hữu ích.",
          ),
          t(
            "The constrained tree must have the lowest training error.",
            "Cây có ràng buộc luôn có lỗi huấn luyện thấp nhất.",
          ),
          t(
            "A smaller train–validation gap guarantees the best forecast regardless of both losses.",
            "Chênh lệch học–xác thực nhỏ bảo đảm dự báo tốt nhất dù hai sai số là bao nhiêu.",
          ),
          t(
            "Regularization is a trade-off, not a guarantee.",
            "Điều chuẩn là sự đánh đổi, không phải bảo đảm.",
          ),
        ),
        one(
          t(
            "What experiment would answer whether more training data help the selected method?",
            "Thí nghiệm nào trả lời được việc thêm dữ liệu huấn luyện có giúp phương pháp đã chọn không?",
          ),
          t(
            "Hold the method fixed, vary training size, and plot error on a common later set.",
            "Giữ phương pháp cố định, thay cỡ tập huấn luyện và vẽ sai số trên cùng tập kỳ sau.",
          ),
          t(
            "Plot these two settings against tree flexibility and call it a learning curve by sample size.",
            "Vẽ hai mức theo độ linh hoạt của cây rồi gọi là đường học theo cỡ mẫu.",
          ),
          t(
            "Replot the training error without collecting any new evidence.",
            "Vẽ lại lỗi huấn luyện mà không thu thêm bằng chứng.",
          ),
          t(
            "A learning curve changes training volume, not just the tree setting.",
            "Đường học thay lượng dữ liệu huấn luyện, không chỉ thay thiết lập cây.",
          ),
        ),
      ],
    };
  }),
  alternate("evaluation", (n) => {
    const a = pick(n, [10, 11, 12, 13, 14]);
    const b = pick(Math.floor(n / 5), [4, 5, 6, 7, 8]);
    return {
      context: t(
        "Two models predict dispatch times. Each residual is observed minus predicted, in minutes. These are four paired forecast results on one later validation day.",
        "Hai mô hình dự báo thời gian xuất kho. Mỗi phần dư bằng quan sát trừ dự báo, tính theo phút. Đây là bốn kết quả dự báo theo cặp trên cùng ngày xác thực kỳ sau.",
      ),
      evidence: chart(
        "bars",
        t("Residuals on the same four batches", "Phần dư trên cùng bốn đợt"),
        t("Batch", "Đợt"),
        t("Residual (minutes)", "Phần dư (phút)"),
        [s(1), s(2), s(3), s(4)],
        [
          [s("A"), [-a, -b, b, a]],
          [s("B"), [b, b, b, b]],
        ],
      ),
      items: [
        one(
          t(
            "If a separate alert flags late dispatches, what does precision divide by?",
            "Nếu quy tắc riêng cảnh báo xuất kho trễ, precision chia cho gì?",
          ),
          t("All alerts sent by that rule.", "Tất cả cảnh báo của quy tắc đó."),
          t(
            "All dispatches that were actually late.",
            "Tất cả đợt thực tế trễ.",
          ),
          t("All batches not flagged.", "Tất cả đợt không được cảnh báo."),
          t(
            "Precision is the share of the alerts that are correct.",
            "Precision là tỷ lệ cảnh báo đúng trong số đã gửi.",
          ),
        ),
        two(
          t(
            "Which two statements correctly read the plotted residuals?",
            "Hai nhận định nào đọc đúng phần dư trên biểu đồ?",
          ),
          t(
            "For model A, batch 1 is predicted too high and batch 4 too low.",
            "Mô hình A dự báo đợt 1 quá cao và đợt 4 quá thấp.",
          ),
          t(
            "The signed residuals for model A cancel, but its absolute errors do not.",
            "Phần dư có dấu của A triệt tiêu, còn sai số tuyệt đối thì không.",
          ),
          t(
            "Both models are unbiased here because residuals are plotted around a zero line.",
            "Cả hai không lệch vì biểu đồ có đường tham chiếu ở 0.",
          ),
          t(
            "Model B's positive residuals mean its predictions were too high.",
            "Phần dư dương của B nghĩa là dự báo quá cao.",
          ),
          t(
            "The sign of observed minus predicted identifies direction; cancellation explains why magnitude needs its own metric.",
            "Dấu của hiệu cho biết chiều sai; vì có thể triệt tiêu nên cần đo riêng độ lớn.",
          ),
        ),
        two(
          t(
            "Which two comparisons are defensible on these four records?",
            "Hai phép so nào có cơ sở trên bốn bản ghi này?",
          ),
          t(
            "Pair model errors by batch before interpreting the average difference.",
            "Đối chiếu lỗi theo cùng đợt trước khi diễn giải chênh lệch trung bình.",
          ),
          t(
            "The signed mean favors A on this sample, but MAE favors B.",
            "Trung bình có dấu cho thấy A ít lệch hơn trên mẫu này, nhưng MAE tốt hơn ở B.",
          ),
          t(
            "Report the gain as guaranteed to recur in every later month.",
            "Báo mức cải thiện chắc chắn sẽ lặp lại ở mọi tháng sau.",
          ),
          t(
            "Drop batch 1 from model A only and keep the comparison unchanged.",
            "Chỉ bỏ đợt 1 của A mà vẫn coi phép so không đổi.",
          ),
          t(
            "A cancels its signed errors; its two large errors raise MAE above B's.",
            "Lỗi có dấu của A triệt tiêu; hai lỗi lớn làm MAE của A cao hơn B.",
          ),
        ),
        one(
          t(
            "A later review rule flags batches based on model scores. What determines whether you can apply a lower threshold?",
            "Quy tắc rà soát kỳ sau cảnh báo dựa trên điểm mô hình. Khi nào có thể dùng ngưỡng thấp hơn?",
          ),
          t(
            "Check additional true and false alerts on validation and verify that their total fits available review slots.",
            "Kiểm tra cảnh báo đúng và nhầm phát sinh trên tập xác thực rồi đối chiếu tổng với số lượt rà soát có thể dùng.",
          ),
          t(
            "Use it whenever the residuals are all positive.",
            "Luôn dùng khi mọi phần dư đều dương.",
          ),
          t(
            "Use it whenever it reduces misses, even if reviews exceed capacity.",
            "Luôn dùng khi giảm bỏ sót, kể cả khi vượt khả năng rà soát.",
          ),
          t(
            "A threshold trades off misses, false alerts and workload.",
            "Chọn ngưỡng phải cân đối bỏ sót, cảnh báo nhầm và tải.",
          ),
        ),
      ],
    };
  }),
];
