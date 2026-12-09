import { p, vn, type CompositeCases } from "./data-mining-composite-types";

export const miningCompositeFoundations = {
  workflow: [
    (n) => ({
      input: p(
        `Order A has two lines worth ${20 + n} and 40 thousand VND. Order B has one line worth 50 thousand VND. The question is which order has higher value.`,
        `Đơn A có hai dòng trị giá ${20 + n} và 40 nghìn đồng. Đơn B có một dòng 50 nghìn đồng. Cần tìm đơn có tổng tiền cao hơn.`,
      ),
      result: p(
        `Order A ranks first with ${60 + n} thousand VND.`,
        `Đơn A đứng đầu với ${60 + n} nghìn đồng.`,
      ),
      check: p(
        "Group by order ID and sum the line values before ranking.",
        "Gộp theo mã đơn và cộng tiền từng dòng trước khi xếp hạng.",
      ),
      errors: [
        p(
          "Order B wins because its line is more expensive than any single line of A.",
          "Đơn B đứng đầu vì dòng của B đắt hơn từng dòng của A.",
        ),
        p(
          "The table represents three different orders.",
          "Bảng có ba đơn khác nhau.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A score is due at 09:30. The basket is visible at 09:${10 + n}. A delivery alert occurred at 09:20 but is first uploaded at 09:${40 + n}.`,
        `Phải có điểm lúc 09:30. Giỏ hàng đã xem được lúc 09:${10 + n}. Cảnh báo vận chuyển xảy ra lúc 09:20 nhưng đến 09:${40 + n} mới được tải lên.`,
      ),
      result: p(
        "Use basket details, but exclude the delivery alert from the 09:30 score.",
        "Dùng thông tin giỏ hàng, không đưa cảnh báo vận chuyển vào điểm lúc 09:30.",
      ),
      check: p(
        "Compare the time a field became visible with the scoring cutoff.",
        "So giờ trường dữ liệu xuất hiện với giờ chốt điểm.",
      ),
      errors: [
        p(
          "Use the alert because the event happened at 09:20.",
          "Dùng cảnh báo vì sự kiện xảy ra lúc 09:20.",
        ),
        p(
          "The upload time can be omitted when reconstructing the historical input.",
          "Có thể bỏ giờ tải lên khi dựng lại dữ liệu quá khứ.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A store has ${70 + n} eligible orders; 10 eventually return. It reviews 12 orders and detects six actual returns.`,
        `Cửa hàng có ${70 + n} đơn đủ điều kiện, sau đó 10 đơn bị trả. Nhóm rà 12 đơn và phát hiện đúng sáu đơn trả.`,
      ),
      result: p(
        "Precision is 6/12 and recall is 6/10.",
        "Precision là 6/12, recall là 6/10.",
      ),
      check: p(
        "Budget 12 reviews, including the six alerts that turn out not to be returns.",
        "Cần đủ người xem 12 đơn, kể cả sáu cảnh báo sau đó không bị trả.",
      ),
      errors: [
        p(
          "Only the six correct alerts consume staff time.",
          "Chỉ sáu cảnh báo đúng mới tốn thời gian.",
        ),
        p(
          `Recall is 6/${70 + n}, because that is the full eligible cohort.`,
          `Recall là 6/${70 + n} vì đây là toàn bộ nhóm đủ điều kiện.`,
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Discovery found a 9-point gap. The team wrote a verification rule: the gap must be at least 5 percentage points in a separate month. The held-out month shows ${12 + n}% against ${8 + n}%.`,
        `Khi thăm dò, chênh lệch là 9 điểm. Quy tắc kiểm chứng đã chốt là phải chênh ít nhất 5 điểm phần trăm ở một tháng riêng. Tập tháng đó cho ${12 + n}% và ${8 + n}%.`,
      ),
      result: p(
        "The new gap is four points and fails the verification rule.",
        "Chênh lệch mới là bốn điểm, không đạt quy tắc kiểm chứng.",
      ),
      check: p(
        "A new search for a larger gap would be another discovery, not a valid confirmation.",
        "Nếu tìm lại để lấy chênh lệch lớn hơn thì đó là lần thăm dò mới, không phải kiểm chứng.",
      ),
      errors: [
        p(
          "The 9-point discovery result already verifies itself.",
          "Kết quả thăm dò 9 điểm tự kiểm chứng được.",
        ),
        p(
          "Any positive gap passes a rule of at least five points.",
          "Cứ chênh dương là đạt ngưỡng ít nhất năm điểm.",
        ),
      ],
    }),
  ],
  preparation: [
    (n) => ({
      input: p(
        `Fee values are 0, blank and ${8 + 2 * n} thousand VND. The zero is confirmed and the blank was not recorded.`,
        `Phí lần lượt là 0, trống và ${8 + 2 * n} nghìn đồng. Số 0 đã xác nhận; ô trống là chưa ghi.`,
      ),
      result: p(
        `The observed mean is ${4 + n} thousand VND.`,
        `Trung bình quan sát là ${4 + n} nghìn đồng.`,
      ),
      check: p(
        "Report two observed values and one missing value.",
        "Báo hai giá trị quan sát và một giá trị thiếu.",
      ),
      errors: [
        p(
          "The recorded zero must be removed as missing.",
          "Phải loại số 0 đã ghi vì là ô thiếu.",
        ),
        p(
          "The blank must be counted as a recorded zero in the observed average.",
          "Phải tính ô trống là số 0 trong trung bình quan sát.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `The training mean and standard deviation are 18 and 4 minutes. A later wait is ${22 + 4 * n} minutes. Use the original scale.`,
        `Trung bình và độ lệch chuẩn huấn luyện là 18 và 4 phút. Lượt chờ kỳ sau mất ${22 + 4 * n} phút. Dùng thang gốc.`,
      ),
      result: p(
        `The later wait is ${1 + n} training standard deviations above the mean.`,
        `Lượt kỳ sau cao hơn trung bình huấn luyện ${1 + n} độ lệch chuẩn.`,
      ),
      check: p(
        "Retain the mean and deviation from training for subsequent rows.",
        "Giữ nguyên trung bình và độ lệch chuẩn từ tập huấn luyện.",
      ),
      errors: [
        p(
          "Replace the training mean with the later wait.",
          "Thay trung bình huấn luyện bằng thời gian chờ kỳ sau.",
        ),
        p(
          "Report the standardized value in minutes.",
          "Báo giá trị chuẩn hóa bằng phút.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `The store recorded ${24 + n} orders Monday, zero during a confirmed Tuesday closure, and ${34 + n} Wednesday. Compare Wednesday with Monday and Tuesday separately.`,
        `Cửa hàng có ${24 + n} đơn vào thứ Hai, không có đơn vào thứ Ba do đóng cửa, và có ${34 + n} đơn vào thứ Tư. Lấy thứ Tư so lần lượt với thứ Hai và thứ Ba.`,
      ),
      result: p(
        "The difference between the two operating days is ten orders.",
        "Hai ngày hoạt động chênh mười đơn.",
      ),
      check: p(
        "Percentage growth relative to the closure day is undefined.",
        "Không xác định tỷ lệ tăng so với ngày đóng cửa.",
      ),
      errors: [
        p(
          "Report zero percent growth from the closure because division is unnecessary.",
          "Báo tăng 0% từ ngày đóng cửa vì không cần chia.",
        ),
        p(
          "Replace the confirmed closure count with a blank to avoid an undefined growth rate.",
          "Đổi số 0 đã xác nhận thành ô trống để tránh tỷ lệ không xác định.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `One source has codes 00${12 + n} and ${12 + n} as distinct keys. A second source timestamps everything in UTC, while the first uses UTC+7.`,
        `Một nguồn dùng hai mã khác nhau là 00${12 + n} và ${12 + n}. Nguồn hai ghi giờ UTC, nguồn đầu dùng UTC+7.`,
      ),
      result: p(
        "Keep both raw codes as text in the join audit.",
        "Giữ cả hai mã gốc dạng văn bản khi rà việc ghép.",
      ),
      check: p(
        "Convert timestamps to a common timezone before comparing them.",
        "Đổi mốc thời gian về cùng múi giờ trước khi so.",
      ),
      errors: [
        p(
          "Convert the two IDs to a number and assume they refer to one record.",
          "Đổi hai mã về số rồi coi là cùng bản ghi.",
        ),
        p(
          "Equal clock text from both sources necessarily means equal time.",
          "Chuỗi giờ giống nhau ở hai nguồn chắc chắn là cùng thời điểm.",
        ),
      ],
    }),
  ],
  visualization: [
    (n) => ({
      input: p(
        `Two histogram bins contain ${14 + n} observations each. The first is 5 minutes wide and the second is 10. Use proportion density.`,
        `Hai khoảng trên biểu đồ có cùng ${14 + n} lượt. Khoảng đầu rộng 5 phút, khoảng sau 10 phút. Dùng mật độ theo tỷ lệ.`,
      ),
      result: p(
        "The two areas are equal, and the narrower bar is twice as high.",
        "Hai diện tích bằng nhau; cột hẹp cao gấp đôi.",
      ),
      check: p(
        "Calculate height as the bin proportion divided by its width.",
        "Tính chiều cao bằng tỷ lệ quan sát trong khoảng chia độ rộng.",
      ),
      errors: [
        p(
          "Equal counts require equal heights in an unequal-width density histogram.",
          "Số lượt bằng nhau buộc chiều cao bằng nhau dù độ rộng khác nhau.",
        ),
        p(
          "The first bar must have twice the area of the second.",
          "Diện tích cột đầu phải gấp đôi cột sau.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `At hours 09:00 and 11:00, ${5 + n} attempts failed in each hour. There were 100 and 200 total attempts respectively. The 10:00 export is unavailable.`,
        `Lúc 09:00 và 11:00, mỗi giờ có ${5 + n} lỗi. Tổng lượt thử lần lượt 100 và 200. Chưa có tệp của 10:00.`,
      ),
      result: p(
        "The 09:00 failure rate is twice the 11:00 rate.",
        "Tỷ lệ lỗi 09:00 gấp đôi 11:00.",
      ),
      check: p(
        "Leave a gap at 10:00 on the time axis.",
        "Để đường đứt ở 10:00 trên trục thời gian.",
      ),
      errors: [
        p(
          "Equal numbers of failures imply equal risk per attempt.",
          "Số lỗi bằng nhau nghĩa là rủi ro trên mỗi lượt bằng nhau.",
        ),
        p(
          "Plot 0% at 10:00 because no export exists.",
          "Điền 0% lúc 10:00 vì không có tệp.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Two teams complete ${95 + n / 2}% and ${96 + n / 2}% of tasks, and the bar chart starts just below the lower rate. The task is to compare their rate levels.`,
        `Hai đội hoàn tất ${vn(95 + n / 2)}% và ${vn(96 + n / 2)}% công việc. Trục biểu đồ cột bắt đầu ngay dưới tỷ lệ thấp hơn. Cần so mức tỷ lệ.`,
      ),
      result: p(
        "Report a one-percentage-point difference.",
        "Báo chênh lệch một điểm phần trăm.",
      ),
      check: p(
        "For bar lengths that represent levels, start both bars at a common zero.",
        "Nếu chiều dài cột thể hiện mức tỷ lệ, bắt đầu cả hai cột từ cùng gốc 0.",
      ),
      errors: [
        p(
          "The ratio of cropped bar lengths equals the ratio of the rates.",
          "Tỷ số chiều dài cột đã cắt trục bằng tỷ số hai tỷ lệ.",
        ),
        p(
          "Use a separate vertical scale for each team to improve comparability.",
          "Dùng thang dọc riêng cho mỗi đội để dễ so hơn.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Within each of two service levels, delay drops when distance increases by ${2 + n} km. All observations in one service level are farther away and slower than all observations in the other.`,
        `Trong từng nhóm dịch vụ, thời gian giảm khi cự ly tăng ${2 + n} km. Mọi điểm ở một nhóm đều xa hơn và chậm hơn mọi điểm ở nhóm kia.`,
      ),
      result: p(
        "A pooled upward pattern would not imply a positive within-service slope.",
        "Xu hướng tăng khi gộp không có nghĩa độ dốc trong từng nhóm cũng dương.",
      ),
      check: p(
        "Show the service levels with distinct symbols on common XY axes.",
        "Dùng ký hiệu riêng cho hai nhóm dịch vụ trên cùng trục XY.",
      ),
      errors: [
        p(
          "The pooled chart proves distance causes longer delays within each group.",
          "Biểu đồ gộp chứng minh cự ly làm thời gian tăng trong từng nhóm.",
        ),
        p(
          "Remove group labels because the difference between groups is irrelevant to interpretation.",
          "Bỏ nhãn nhóm vì khác biệt giữa nhóm không ảnh hưởng diễn giải.",
        ),
      ],
    }),
  ],
} satisfies CompositeCases;
