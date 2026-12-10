import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { crowdCourseId, t } from "./model";
import { crowdPlatform } from "./platform";

const cases = [
  { town: t("a riverside district", "khu ven sông"), count: 20, fee: 10 },
  { town: t("a hillside district", "khu trên đồi"), count: 30, fee: 15 },
  { town: t("a port district", "khu cảng"), count: 40, fee: 20 },
  { town: t("a market district", "khu chợ"), count: 50, fee: 25 },
  { town: t("a suburban district", "khu ngoại ô"), count: 60, fee: 30 },
] as const;
const family = (
  key: string,
  build: (scenario: (typeof cases)[number]) => Choice,
) => ({
  key,
  cases: cases.map(build),
});

export function crowdPlatformReview() {
  const pool = analyticsPool(crowdCourseId + "-" + crowdPlatform.key, {
    easy: [
      family("other-side-value", ({ town }) =>
        one(
          t(
            "In " +
              town[0] +
              ", more eligible workshops make projects easier for backers to find. If that mechanism holds, which effect is it?",
            "Ở " +
              town[1] +
              ", thêm xưởng đủ điều kiện giúp người góp dễ tìm dự án. Nếu cơ chế này đúng, đây là tác động nào?",
          ),
          t(
            "Positive cross-side effect for backers.",
            "Tác động chéo phía tích cực đối với người góp.",
          ),
          t(
            "Negative same-side effect for backers.",
            "Tác động cùng phía tiêu cực đối với người góp.",
          ),
          t(
            "Positive same-side effect among workshops.",
            "Tác động cùng phía tích cực giữa các xưởng.",
          ),
          t("Payment settlement only.", "Chỉ là thanh toán thành công."),
        ),
      ),
      family("settlement-denominator", ({ town, count }) =>
        one(
          t(
            "Foundry in " +
              town[0] +
              " has " +
              count +
              " matched orders. Half settle, and some have paid out. Which denominator is used for settlement among matched orders?",
            "Foundry ở " +
              town[1] +
              " ghép được " +
              count +
              " đơn. Một nửa thực thu và một số đơn đã được chuyển tiền. Mẫu số của tỷ lệ thực thu trong nhóm đã ghép là gì?",
          ),
          t(count + " matched orders.", count + " đơn đã ghép."),
          t(count / 2 + " settled orders.", count / 2 + " đơn thực thu."),
          t(
            "All registered backers in the district.",
            "Tất cả tài khoản người góp trong khu vực.",
          ),
          t(
            "All approved campaigns in the district.",
            "Tất cả dự án đã duyệt trong khu vực.",
          ),
        ),
      ),
      family("fee-sum", ({ town, fee }) =>
        one(
          t(
            "In " +
              town[0] +
              ", a policy shifts " +
              fee +
              " thousand VND of a fixed platform charge from the workshop to the backer. What does it hold constant per settled order?",
            "Ở " +
              town[1] +
              ", phương án chuyển " +
              fee +
              " nghìn đồng phí từ xưởng sang người góp nhưng giữ tổng phí cố định. Khoản nào không đổi trên mỗi đơn đã thu tiền?",
          ),
          t("The platform's total fee.", "Tổng phí nền tảng thu."),
          t(
            "The backer's checkout price.",
            "Giá người góp trả lúc thanh toán.",
          ),
          t("The workshop's proceeds after fees.", "Tiền xưởng nhận sau phí."),
          t(
            "The share of the fee paid by the workshop.",
            "Tỷ phần phí do xưởng chịu.",
          ),
        ),
      ),
      family("label-the-cutoff", ({ town, count }) =>
        one(
          t(
            "Foundry in " +
              town[0] +
              " has " +
              count +
              " settled orders. Some are scheduled for payout tomorrow. Which evidence justifies counting one as paid out today?",
            "Foundry ở " +
              town[1] +
              " có " +
              count +
              " đơn thực thu. Một số dự kiến chuyển tiền ngày mai. Bằng chứng nào cho phép tính một đơn đã chuyển trong hôm nay?",
          ),
          t(
            "A completed transfer recorded by today's cutoff.",
            "Có khoản chuyển hoàn tất, ghi nhận trước hoặc đúng mốc hôm nay.",
          ),
          t(
            "A pledge recorded tomorrow.",
            "Có cam kết được ghi nhận ngày mai.",
          ),
          t(
            "The payout was scheduled, without any completed transfer.",
            "Có lịch chuyển nhưng chưa có giao dịch hoàn tất.",
          ),
          t(
            "The project is eligible to be listed.",
            "Dự án đủ điều kiện đăng.",
          ),
        ),
      ),
      {
        key: "mechanism-and-output",
        cases: [
          one(
            t(
              "A workshop wants residents to submit prototype drawings, but it does not need capital or outcome estimates. Which mechanism fits?",
              "Một xưởng muốn người dân nộp bản vẽ nguyên mẫu, không cần vốn hay ước tính kết quả. Cách nào phù hợp?",
            ),
            t(
              "An open call for designs with judging and reuse terms.",
              "Lời mời nộp bản vẽ có tiêu chí chấm và điều khoản sử dụng lại.",
            ),
            t(
              "A campaign offering rewards for settled pledges.",
              "Chiến dịch hứa trả thưởng để nhận tiền góp.",
            ),
            t(
              "A simulated claim about the opening date.",
              "Hợp đồng mô phỏng về ngày khai trương.",
            ),
            t(
              "An account that reports only post-approval payouts.",
              "Tài khoản chỉ báo khoản đã chuyển sau duyệt.",
            ),
          ),
          one(
            t(
              "A public call collected 40 design entries. No money was requested. What can the organizer report?",
              "Đợt mời công khai thu 40 bản thiết kế và không kêu gọi tiền. Bên tổ chức có thể báo gì?",
            ),
            t(
              "Forty submissions were received, with no funding collected through the call.",
              "Đã nhận 40 bài nộp; đợt này không thu tiền góp.",
            ),
            t(
              "Forty projects reached their funding targets.",
              "Bốn mươi dự án đạt mục tiêu gọi vốn.",
            ),
            t(
              "Forty independent forecasts agreed.",
              "Bốn mươi dự báo độc lập đã đồng ý với nhau.",
            ),
            t(
              "Forty prototypes passed the test.",
              "Bốn mươi nguyên mẫu đã vượt kiểm tra.",
            ),
          ),
          one(
            t(
              "A simulated claim pays 100 points if a project delivers by June 30. It trades at 62 before the date. What is 62?",
              "Hợp đồng mô phỏng trả 100 điểm nếu dự án giao trước hoặc đúng 30/6. Trước hạn, giá là 62 điểm. Số 62 biểu thị gì?",
            ),
            t(
              "A market signal under the stated assumptions, not a verified delivery.",
              "Tín hiệu từ thị trường theo các giả định, không phải xác nhận đã giao.",
            ),
            t(
              "Sixty-two million VND in cash for production.",
              "Sáu mươi hai triệu đồng vốn sản xuất.",
            ),
            t(
              "Sixty-two verified deliveries.",
              "Sáu mươi hai lượt giao được xác minh.",
            ),
            t(
              "A guarantee of payment to suppliers.",
              "Bảo đảm nhà cung cấp được thanh toán.",
            ),
          ),
          one(
            t(
              "A design call is public but accepts only a file format costing contributors money to produce. What does this show about access?",
              "Cuộc mời thiết kế công khai nhưng chỉ nhận định dạng mà người nộp phải trả phí để tạo. Điều này cho thấy gì về khả năng tham gia?",
            ),
            t(
              "Anyone may see the call, while the format still limits practical participation.",
              "Ai cũng có thể đọc lời mời, nhưng định dạng vẫn hạn chế khả năng tham gia thực tế.",
            ),
            t(
              "Everyone has equal practical access because the page is public.",
              "Ai cũng có khả năng tham gia như nhau vì trang công khai.",
            ),
            t(
              "A public call is necessarily a funding campaign.",
              "Lời mời công khai nhất thiết là một chiến dịch gọi vốn.",
            ),
            t(
              "The constraint disappears once the results are announced.",
              "Rào cản tự mất đi khi công bố kết quả.",
            ),
          ),
          one(
            t(
              "Residents propose funding a workshop and separately forecasting inspection. What rule makes the forecast outcome auditable?",
              "Người dân muốn tài trợ một xưởng và dự báo kết quả kiểm tra riêng. Quy tắc nào giúp kiểm chứng kết quả dự báo?",
            ),
            t(
              "Name the exact event, date and verifier before people participate.",
              "Xác định trước sự kiện cụ thể, ngày và người xác minh.",
            ),
            t(
              "Use total pledges instead of the inspection result.",
              "Lấy tổng cam kết góp để thay kết quả kiểm tra.",
            ),
            t(
              "Change the passing criteria after predictions arrive.",
              "Đổi chuẩn đạt sau khi nhận dự báo.",
            ),
            t(
              "Count each payment as one correct forecast regardless of outcome.",
              "Tính mỗi khoản thanh toán là một dự báo đúng bất kể kết quả.",
            ),
          ),
        ],
      },
    ],
    medium: [
      family("read-opposing-rates", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", the number of matched searches stays at " +
              count +
              ", while eligible searches double and approved projects remain fixed. Which two observations follow?",
            "Ở " +
              town[1] +
              ", số lượt tìm ghép được vẫn là " +
              count +
              ", số lượt tìm đủ điều kiện tăng gấp đôi, còn số dự án đã duyệt không đổi. Hai nhận định nào đúng?",
          ),
          t("The search match rate falls.", "Tỷ lệ lượt tìm ghép được giảm."),
          t(
            "The same number of successful searches does not establish the same success per visitor.",
            "Số lượt tìm thành công không đổi chưa cho thấy tỷ lệ theo người tìm không đổi.",
          ),
          t(
            "The platform necessarily paid out fewer orders.",
            "Nền tảng chắc chắn chuyển tiền cho ít đơn hơn.",
          ),
          t(
            "The search match rate doubles.",
            "Tỷ lệ lượt tìm ghép được tăng gấp đôi.",
          ),
        ),
      ),
      family("shift-fees-read-both-sides", ({ town, fee }) =>
        both(
          t(
            "In " +
              town[0] +
              ", the fixed listed price and total platform fee do not change, but " +
              fee +
              " thousand VND moves from the backer's fee to the workshop's fee. Which two changes follow?",
            "Ở " +
              town[1] +
              ", giữ nguyên giá niêm yết và tổng phí nhưng chuyển " +
              fee +
              " nghìn đồng phí từ người góp sang xưởng. Hai thay đổi nào xảy ra?",
          ),
          t(
            "Backers pay less per settled order.",
            "Người góp trả ít hơn trên mỗi đơn đã thu.",
          ),
          t(
            "Workshops keep less net cash per settled order.",
            "Xưởng nhận ít tiền ròng hơn trên mỗi đơn đã thu.",
          ),
          t(
            "The platform necessarily earns less per settled order.",
            "Nền tảng chắc chắn thu ít phí hơn trên mỗi đơn đã thu.",
          ),
          t(
            "The listed price falls despite being held fixed.",
            "Giá niêm yết giảm dù đã giữ cố định.",
          ),
        ),
      ),
      family("identify-bottleneck", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", a checkout pilot reports the same " +
              count +
              " matched orders and more settlements. The same five orders are counted as paid out in each group. Which two conclusions are supported?",
            "Ở " +
              town[1] +
              ", thử nghiệm thanh toán ghi cùng " +
              count +
              " đơn ghép và thực thu nhiều đơn hơn. Cả hai nhóm đều ghi nhận năm đơn đã được chuyển tiền. Hai kết luận nào có căn cứ?",
          ),
          t(
            "Settlement among matched orders rose.",
            "Tỷ lệ thực thu trong nhóm đã ghép tăng.",
          ),
          t(
            "Payout among settled orders fell.",
            "Tỷ lệ đã chuyển trong nhóm thực thu giảm.",
          ),
          t(
            "All newly settled money was paid to workshops.",
            "Mọi khoản vừa thực thu đều đã chuyển cho xưởng.",
          ),
          t(
            "The number of compatible matches increased.",
            "Số đơn ghép phù hợp tăng.",
          ),
        ),
      ),
      family("keep-maturity-comparable", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", a dashboard compares " +
              count +
              " new visitors with a prior seven-day cohort. The new visitors have had only two days to act. What two changes or qualifications are appropriate?",
            "Ở " +
              town[1] +
              ", báo cáo so " +
              count +
              " người xem mới với nhóm cũ đã theo dõi bảy ngày. Nhóm mới mới có hai ngày để hành động. Hai cách xử lý hoặc lưu ý nào phù hợp?",
          ),
          t(
            "Compare both groups after the same follow-up time.",
            "So hai nhóm sau cùng khoảng thời gian theo dõi.",
          ),
          t(
            "Treat new visitors without a pledge as unresolved for a seven-day measure.",
            "Chưa kết luận người mới chưa cam kết đối với chỉ tiêu bảy ngày.",
          ),
          t(
            "Count all new visitors as completed pledgers.",
            "Tính mọi người mới là đã cam kết.",
          ),
          t(
            "Replace the visitor denominator with paid-out orders.",
            "Thay mẫu số người xem bằng số đơn đã chuyển tiền.",
          ),
        ),
      ),
    ],
    hard: [
      family("deposit-from-itemized-clearing", ({ town, fee }) => {
        const gross = 40 * fee;
        const refund = 6 * fee;
        const reserve = 8 * fee;
        const release = 2 * fee;
        const expected = gross - refund - fee - reserve + release;
        return both(
          t(
            "In " +
              town[0] +
              ", the processor batch includes " +
              gross +
              " in collections, " +
              refund +
              " in refunds, " +
              fee +
              " in fees, " +
              reserve +
              " newly held and " +
              release +
              " in reserve released. A further refund of " +
              3 * fee +
              " was assigned to tomorrow's batch. Which two statements should the controller record? Amounts are in thousand VND.",
            "Ở " +
              town[1] +
              ", đợt đối soát gồm " +
              gross +
              " tiền thu, " +
              refund +
              " tiền hoàn, " +
              fee +
              " tiền phí, " +
              reserve +
              " mới bị giữ và " +
              release +
              " được trả từ khoản đã giữ. Một khoản hoàn khác là " +
              3 * fee +
              " thuộc đợt ngày mai. Hai ghi nhận nào đúng? Đơn vị: nghìn đồng.",
          ),
          t(
            "Expected deposit today: " + expected + ".",
            "Khoản dự kiến báo Có hôm nay: " + expected + ".",
          ),
          t(
            "The later refund belongs to tomorrow's reconciliation.",
            "Khoản hoàn đến sau thuộc đợt đối soát ngày mai.",
          ),
          t(
            "Expected deposit today: " + (expected - 3 * fee) + ".",
            "Khoản dự kiến báo Có hôm nay: " + (expected - 3 * fee) + ".",
          ),
          t(
            "The new reserve belongs in today's contribution as earned revenue.",
            "Khoản mới bị giữ được tính là doanh thu hôm nay.",
          ),
        );
      }),
      family("fixed-age-settlement", ({ town, count }) => {
        const mature = 4 * count;
        const onTime = 3 * count;
        const late = count / 2;
        return both(
          t(
            "In " +
              town[0] +
              ", " +
              mature +
              " orders have been observed for at least 48 hours. " +
              onTime +
              " were paid by then and " +
              late +
              " more were paid later. Another " +
              count +
              " orders are less than 48 hours old. Which two statements belong in the fixed-age report?",
            "Ở " +
              town[1] +
              ", có " +
              mature +
              " đơn đã theo dõi đủ 48 giờ. Trong số đó, " +
              onTime +
              " đơn thu đúng hạn, " +
              late +
              " đơn thu muộn hơn. Còn " +
              count +
              " đơn chưa đủ 48 giờ. Hai nhận định nào phù hợp với báo cáo theo mốc 48 giờ?",
          ),
          t(
            "The observed on-time rate is 75%.",
            "Tỷ lệ thu đúng hạn trong nhóm đã theo dõi đủ là 75%.",
          ),
          t(
            count +
              " orders are still being followed and are reported separately.",
            count + " đơn chưa theo dõi đủ thời gian, cần ghi riêng.",
          ),
          t(
            "The late receipts raise the 48-hour rate to 87.5%.",
            "Tính thêm các đơn thu muộn thì tỷ lệ đúng hạn 48 giờ tăng lên 87,5%.",
          ),
          t(
            "All recent orders count as failures at 48 hours.",
            "Tính toàn bộ đơn chưa đủ 48 giờ thành đơn thu không đúng hạn.",
          ),
        );
      }),
      family("routine-queue-capacity", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", a queue opens with " +
              count +
              " eligible payouts. A faster checkout adds 18, and the team can complete 15. Nothing else enters or leaves. Which two statements are true?",
            "Hàng chờ ở " +
              town[1] +
              " có " +
              count +
              " khoản đủ điều kiện đầu ngày. Thanh toán nhanh hơn đưa vào 18 khoản mới; nhóm chuyển xong tối đa 15. Không có khoản vào hoặc ra khác. Hai nhận định nào đúng?",
          ),
          t(
            "The queue ends at " + (count + 3) + " waiting.",
            "Cuối ngày còn " + (count + 3) + " khoản chờ.",
          ),
          t(
            "You need dated records to tell whether the oldest item's wait grew.",
            "Cần hồ sơ có thời điểm để biết khoản lâu nhất đã đợi lâu hơn không.",
          ),
          t(
            "All 18 incoming payouts complete because checkout is faster.",
            "Cả 18 khoản mới được chuyển xong vì thanh toán nhanh hơn.",
          ),
          t("Queue size decreased by 15.", "Hàng chờ giảm 15 khoản."),
        ),
      ),
      family("shared-stock-spillover", ({ town, count }) =>
        both(
          t(
            "Two booking groups in " +
              town[0] +
              " each have " +
              count +
              " people and share exactly " +
              count +
              " kit slots. All slots fill; fast users take 70% of them. What can this result support?",
            "Hai nhóm đặt ở " +
              town[1] +
              " mỗi nhóm có " +
              count +
              " người, dùng chung đúng " +
              count +
              " suất. Tất cả suất đã cấp; nhóm nhanh lấy 70% số suất. Kết quả có thể cho biết gì?",
          ),
          t(
            "The system matched 50% of all eligible people.",
            "Toàn hệ thống ghép được 50% tổng số người đủ điều kiện.",
          ),
          t(
            "The groups can redistribute slots without increasing total matches.",
            "Suất có thể chuyển giữa hai nhóm mà tổng ghép không tăng.",
          ),
          t(
            "A rollout for everyone will match 70% with unchanged capacity.",
            "Áp luồng nhanh cho mọi người sẽ ghép được 70% dù năng lực không đổi.",
          ),
          t(
            "Random assignment guarantees neither group can affect the other.",
            "Chia ngẫu nhiên bảo đảm hai nhóm không ảnh hưởng lẫn nhau.",
          ),
        ),
      ),
      family("allocation-not-registration", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", " +
              count +
              " additional eligible backers arrive, but the only compatible project is already full. Which two checks can distinguish unmet demand from poor checkout?",
            "Ở " +
              town[1] +
              ", thêm " +
              count +
              " người góp đủ điều kiện nhưng dự án duy nhất phù hợp đã hết suất. Hai bước nào phân biệt thiếu lựa chọn với vấn đề thanh toán?",
          ),
          t(
            "Count compatible slots still available when each request arrives.",
            "Đếm số suất phù hợp còn trống lúc mỗi yêu cầu đến.",
          ),
          t(
            "Measure failed payments among attempts made after a match.",
            "Đo khoản thu thất bại trong các lượt thanh toán sau khi ghép.",
          ),
          t(
            "Treat every unmatched request as a failed charge.",
            "Coi mọi yêu cầu chưa ghép là thanh toán lỗi.",
          ),
          t(
            "Assume an increase in accounts added physical capacity.",
            "Giả định có thêm tài khoản thì tự có thêm số suất.",
          ),
        ),
      ),
      family("control-for-channel", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", advertising brings " +
              count +
              " additional paid-channel visitors. Paid visitors convert less often than organic visitors, and each channel's rate stays constant. Which two interpretations are justified?",
            "Ở " +
              town[1] +
              ", quảng cáo mang thêm " +
              count +
              " người xem từ kênh trả phí. Kênh trả phí có tỷ lệ thấp hơn kênh tự nhiên, và tỷ lệ từng kênh không đổi. Hai cách diễn giải nào có căn cứ?",
          ),
          t(
            "Changing the channel mix can lower the pooled rate.",
            "Đổi cơ cấu kênh có thể làm tỷ lệ chung giảm.",
          ),
          t(
            "A fixed channel mix would remove this composition difference.",
            "So theo cùng cơ cấu kênh sẽ loại phần khác biệt do cơ cấu.",
          ),
          t(
            "At least one channel's conversion must have deteriorated.",
            "Ít nhất một kênh chắc chắn chuyển đổi kém đi.",
          ),
          t(
            "Fee revenue must fall by the same percentage as pooled conversion.",
            "Doanh thu phí chắc chắn giảm cùng tỷ lệ phần trăm với tỷ lệ chuyển đổi chung.",
          ),
        ),
      ),
      family("retry-is-not-new-order", ({ town, count }) =>
        both(
          t(
            "In " +
              town[0] +
              ", there are " +
              count +
              " matched orders, each with one original payment attempt; three are retried the next day. One retry succeeds after the original cutoff. Which two rules correctly count the original cohort?",
            "Ở " +
              town[1] +
              ", có " +
              count +
              " đơn đã ghép, mỗi đơn đã thử thu một lần; ba đơn thử lại ngày sau. Một lượt thử lại thành công sau mốc chốt cũ. Hai quy tắc nào đếm đúng nhóm ban đầu?",
          ),
          t(
            "Keep one row per matched order even when it is retried.",
            "Mỗi đơn đã ghép chỉ một dòng dù thu lại nhiều lần.",
          ),
          t(
            "Exclude that later successful settlement from the original cutoff.",
            "Không đưa khoản thực thu sau mốc vào kết quả ở mốc cũ.",
          ),
          t(
            "Add three to the original matched-order denominator.",
            "Cộng ba vào mẫu số đơn ghép ban đầu.",
          ),
          t(
            "Backdate the retry to when the order first matched.",
            "Lùi ngày thực thu của lượt thử lại về ngày ghép đơn.",
          ),
        ),
      ),
      family("repayment-versus-net", ({ town, count, fee }) =>
        both(
          t(
            "A lending partner in " +
              town[0] +
              " collected " +
              count +
              " million VND from borrowers and is due " +
              fee +
              " million for new loans. It remits the difference. Which two amounts describe the two distinct records?",
            "Đối tác cho vay ở " +
              town[1] +
              " thu " +
              count +
              " triệu đồng từ bên vay và được nhận " +
              fee +
              " triệu cho khoản vay mới. Đối tác chuyển phần chênh. Hai số nào ghi đúng hai nghiệp vụ riêng?",
          ),
          t(
            "Gross repayments collected: " + count + " million VND.",
            "Tổng tiền trả nợ đã thu: " + count + " triệu đồng.",
          ),
          t(
            "Net transfer from the partner: " + (count - fee) + " million VND.",
            "Đối tác chuyển ròng: " + (count - fee) + " triệu đồng.",
          ),
          t(
            "New loan disbursements: " + (count + fee) + " million VND.",
            "Giải ngân khoản vay mới: " + (count + fee) + " triệu đồng.",
          ),
          t(
            "Borrower repayment shortfall: " + fee + " million VND.",
            "Tiền trả nợ bị thiếu: " + fee + " triệu đồng.",
          ),
        ),
      ),
    ],
    match: [
      [
        t("Same-side effect", "Tác động cùng phía"),
        t(
          "Additional participants change value within their own group.",
          "Người tham gia mới làm đổi lợi ích trong chính nhóm đó.",
        ),
      ],
      [
        t("Cross-side effect", "Tác động chéo phía"),
        t(
          "Participation on one side changes value for the other.",
          "Một bên tham gia nhiều hơn làm đổi lợi ích của bên kia.",
        ),
      ],
      [
        t("Compatible match", "Lượt ghép phù hợp"),
        t(
          "A request is allocated an eligible, available slot.",
          "Một yêu cầu nhận được suất còn trống và phù hợp.",
        ),
      ],
      [
        t("Settlement", "Thực thu"),
        t("The order payment clears.", "Khoản thanh toán của đơn đã về."),
      ],
      [
        t("Payout", "Chuyển tiền cho xưởng"),
        t(
          "Funds are transferred from the platform to the workshop.",
          "Tiền được chuyển từ nền tảng về xưởng.",
        ),
      ],
      [
        t("Project reach", "Tỷ lệ dự án ghép được"),
        t(
          "Distinct matched projects divided by eligible projects.",
          "Số dự án riêng đã ghép chia số dự án đủ điều kiện.",
        ),
      ],
    ] satisfies Pair[],
    diagnose: [
      [
        t(
          "More visits, unchanged matches",
          "Thêm lượt tìm, không thêm lượt ghép",
        ),
        t(
          "Check useful project choices and remaining capacity.",
          "Kiểm tra dự án phù hợp và số suất còn lại.",
        ),
      ],
      [
        t(
          "Unchanged matches, more payment failures",
          "Lượt ghép không đổi, thu tiền lỗi nhiều hơn",
        ),
        t(
          "Audit payment attempts per matched order.",
          "Đối chiếu các lượt thu theo từng đơn đã ghép.",
        ),
      ],
      [
        t(
          "More settled orders, slower payout",
          "Thêm đơn thực thu, chuyển cho xưởng chậm hơn",
        ),
        t(
          "Check transfer dates against the payout schedule.",
          "So ngày chuyển tiền với lịch trả cho xưởng.",
        ),
      ],
      [
        t(
          "Pooled rate drops, channel rates unchanged",
          "Tỷ lệ chung giảm, từng kênh giữ nguyên",
        ),
        t(
          "Compare channel weights before changing the interface.",
          "So tỷ trọng các kênh trước khi sửa giao diện.",
        ),
      ],
      [
        t(
          "One flexible request uses the only slot another can accept",
          "Yêu cầu linh hoạt chiếm suất duy nhất phù hợp với người khác",
        ),
        t(
          "Compare a feasible allocation preserving the scarce slot.",
          "So phương án ghép khả thi giữ lại suất hiếm.",
        ),
      ],
      [
        t(
          "Partner net transfer is smaller than cash collected from borrowers",
          "Đối tác chuyển ròng ít hơn tiền thu từ bên vay",
        ),
        t(
          "Trace gross repayment and new funding as separate flows.",
          "Đối chiếu tiền trả nợ và tiền cấp khoản mới thành hai dòng riêng.",
        ),
      ],
    ] satisfies Pair[],
  });
  return composeAssessment(pool.id + "-review", [pool], "SECTION_REVIEW");
}
