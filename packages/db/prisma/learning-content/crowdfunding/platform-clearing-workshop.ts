import { crowdLesson, crowdPractice, t } from "./model";

export const processorComparisonFile =
  crowdPractice + "/processor-clearing-comparison.csv";

export const readingProcessorComparison = crowdLesson({
  key: "compare-processor-clearing-terms-and-payout-readiness",
  title: t(
    "Choose a processor using the bank report and payout ledger",
    "Chọn đơn vị thanh toán dựa trên sao kê và sổ trả tiền cho xưởng",
  ),
  concept: t(
    "The cheapest processor is not necessarily the best one to pilot. You need a deposit that reconciles, enough cash for the amounts due to vendors today, and an operating contribution that covers the cost of the service. A processor's reserve affects the cash deposit; a vendor hold affects what is due today. They are not interchangeable.",
    "Đơn vị có phí thấp nhất chưa chắc phù hợp nhất để chạy thử. Tiền về phải khớp sao kê, phải đủ trả các khoản đến hạn của xưởng hôm nay và số tiền còn lại sau chi phí phải đạt mức yêu cầu. Tiền đơn vị xử lý giữ lại làm thay đổi số tiền về; khoản tạm giữ của xưởng làm thay đổi số phải trả hôm nay. Không lấy khoản này thay cho khoản kia.",
  ),
  method: t(
    "Use the original [processor comparison CSV](" +
      processorComparisonFile +
      "). Each row is a separate simulated pilot day ending at 17:00, not three deposits on the same day. Amounts are in thousand VND, except the final count of eligible payouts already older than 24 hours. Columns B to F are gross, refund, processor fee, new reserve and released reserve; G is the bank deposit. H is the total entitlement on the vendor ledger and I is the part held for documented delivery checks. J is earned service fees and K is support cost. There is no opening cash or other obligation in this exercise. For payout, only the matched bank deposit is available; the processor takes its fee from it but does not pay vendors directly.",
    "Dùng [CSV so sánh đơn vị xử lý](" +
      processorComparisonFile +
      "). Mỗi dòng là một phương án thử riêng, chốt lúc 17 giờ, không phải ba khoản tiền về trong cùng ngày. Số tiền tính bằng nghìn đồng; riêng cột cuối là số khoản đủ điều kiện chuyển đã chờ quá 24 giờ. Cột B đến F là tổng thu, tiền hoàn, phí xử lý, tiền mới bị giữ và tiền giữ được trả về; G là khoản báo Có. H là tổng số tiền xưởng được hưởng theo sổ, I là phần tạm giữ để xác minh việc giao hàng. J là phí dịch vụ nền tảng được hưởng và K là chi phí hỗ trợ. Bài này không có số dư đầu kỳ hay nghĩa vụ khác. Chỉ dùng tiền báo Có đã đối chiếu để trả xưởng. Đơn vị xử lý trừ phí trước khi chuyển tiền về, không trả thẳng cho xưởng.",
  ),
  worked: t(
    'Assume the CSV header is in row 1. In M2 compute expected deposit with =B2-C2-D2-E2+F2. In N2 use =G2-M2 for the bank difference. In O2 use =H2-I2 for the amount due. In P2 use =J2-D2-K2 for contribution after the stated costs. In Q2 use =IF(N2=0,MAX(0,O2-G2),"CHECK BANK") for the payout cash shortfall. Fill down without changing the input rows. Cedar\'s expected and matched deposits are 4,000. Its vendor amount due is 4,100 - 350 = 3,750, so there is no cash shortfall. Contribution is 530 - 140 - 70 = 320 and one payout has aged past the target. The pilot requires zero bank difference, zero cash shortfall, at least 300 contribution and at most one aged payout.',
    'Giả sử dòng 1 là tiêu đề. Tại M2 tính tiền dự kiến về bằng =B2-C2-D2-E2+F2. Tại N2 tính chênh lệch sao kê =G2-M2. Tại O2 tính tiền đến hạn =H2-I2. Tại P2 tính số còn lại sau chi phí =J2-D2-K2. Tại Q2 tính khoản thiếu để trả xưởng bằng =IF(N2=0,MAX(0,O2-G2),"CHECK BANK"). Sao chép công thức xuống các dòng sau và giữ nguyên dữ liệu đầu vào. Với Cedar, tiền dự kiến về và số đã khớp sao kê đều là 4.000. Xưởng đến hạn nhận 4.100 - 350 = 3.750, nên không thiếu tiền. Nền tảng còn 530 - 140 - 70 = 320 và có một khoản chờ quá hạn. Để đạt yêu cầu thử, sao kê phải khớp, không thiếu tiền trả xưởng, còn ít nhất 300 sau chi phí và không quá một khoản chờ quá hạn.',
  ),
  variationTitle: t(
    "A reserve release changes cash, not today's contribution",
    "Trả lại tiền giữ làm đổi tiền mặt, không làm đổi phần còn lại sau chi phí",
  ),
  variation: t(
    "For River, keep the original charges and vendor ledger but suppose the processor releases 80 from a prior reserve by 17:00 and the bank deposit rises by the same amount. Expected and actual deposits become 3,780, so both match and cover 3,750 due. The contribution remains 305. With no aged payouts, River now also meets the stated conditions. This depends on the release happening by the cutoff, not on a promise to release tomorrow.",
    "Với River, giữ nguyên phí và sổ xưởng nhưng giả sử trước 17 giờ đơn vị xử lý trả lại 80 từ tiền giữ trước đó, và ngân hàng báo Có thêm đúng số đó. Tiền dự kiến về và tiền thực về đều thành 3.780, khớp nhau và đủ trả 3.750 đến hạn. Phần còn lại sau chi phí vẫn là 305. Không có khoản chờ quá hạn nên River cũng đạt yêu cầu. Điều này chỉ đúng nếu tiền về trước giờ chốt, không phải đơn vị hứa ngày mai mới trả.",
  ),
  practice: [
    t(
      "Before trying the change above, fill down Cedar's formulas for River and Grove using the original CSV. Mark each unmet condition, then recommend a pilot and name the evidence you would check before reconsidering Grove. Do not clear its bank exception just because the recorded deposit exceeds the amount due.",
      "Trước khi thử thay đổi ở trên, sao chép công thức Cedar xuống River và Grove bằng dữ liệu gốc. Đánh dấu từng điều kiện không đạt rồi đề xuất phương án thử; nêu bằng chứng cần kiểm tra trước khi xét lại Grove. Không bỏ qua chênh lệch sao kê chỉ vì tiền báo Có lớn hơn tiền đến hạn.",
    ),
    t(
      "River matches at 3,700 but is 50 short of the 3,750 due. It leaves 305 after costs, and no eligible payout is past 24 hours. Grove expects 4,040 but the bank shows 4,020, so the difference is -20. The amount due is 3,730; leave the shortfall result unresolved until the batch and bank references agree. Grove also misses the contribution floor by five (295 versus 300) and has three aged payouts. Check the processor's itemized batch, the bank reference and any fee or refund recorded around 17:00. Only Cedar meets all original conditions.",
      "River khớp ở 3.700 nhưng còn thiếu 50 để trả 3.750 đến hạn. Sau chi phí còn 305 và không có khoản đủ điều kiện nào đã chờ quá 24 giờ. Grove dự kiến về 4.040 nhưng sao kê có 4.020, chênh lệch -20. Tiền đến hạn là 3.730; để kết quả thiếu hay đủ ở trạng thái chưa xác định cho đến khi đối chiếu xong đợt và mã tham chiếu ngân hàng. Grove cũng thiếu năm so với mức yêu cầu (295 thay vì 300) và có ba khoản quá hạn. Kiểm tra chi tiết đợt, mã báo Có và các khoản phí hoặc hoàn tiền ghi gần 17 giờ. Chỉ Cedar đạt mọi điều kiện ban đầu.",
    ),
  ],
  check: [
    t(
      "Why can't River pay everything due on the original schedule?",
      "Vì sao River chưa thể trả hết các khoản đến hạn theo lịch ban đầu?",
    ),
    t(
      "The matched bank deposit is 50 thousand below the amount due.",
      "Khoản báo Có đã khớp thấp hơn tiền đến hạn 50 nghìn.",
    ),
    t(
      "The reserve held by the processor is identical to vendor holds.",
      "Tiền đơn vị xử lý giữ lại chính là tiền đang tạm giữ của xưởng.",
    ),
    t(
      "River's contribution is below the 300-thousand floor.",
      "River còn ít hơn mức yêu cầu 300 nghìn sau chi phí.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
