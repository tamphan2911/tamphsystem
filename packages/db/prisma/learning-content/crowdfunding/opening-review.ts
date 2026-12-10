import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { crowdCourseId, t } from "./model";
import { crowdOpening } from "./opening";

const cases = [
  { project: t("Bike stand", "Giá sửa xe"), goal: 100, paid: 6, failed: 4 },
  { project: t("Tool rack", "Kệ dụng cụ"), goal: 80, paid: 5, failed: 3 },
  { project: t("Repair lamp", "Đèn sửa đồ"), goal: 150, paid: 8, failed: 9 },
  { project: t("Parts tray", "Khay linh kiện"), goal: 120, paid: 7, failed: 8 },
  {
    project: t("Tool pouch", "Túi đựng dụng cụ"),
    goal: 60,
    paid: 3,
    failed: 2,
  },
] as const;
type Scenario = (typeof cases)[number];
const family = (key: string, build: (scenario: Scenario) => Choice) => ({
  key,
  cases: cases.map(build),
});

export const crowdOpeningBank = analyticsPool(
  crowdCourseId + "-" + crowdOpening.key,
  {
    easy: [
      family("classify-product-promise", ({ project }) =>
        one(
          t(
            "The " +
              project[0] +
              " campaign promises each contributor one product but no money or shares. What kind of promise is it?",
            "Chiến dịch " +
              project[1] +
              " cam kết giao một sản phẩm cho mỗi người góp, không trả tiền hay cấp cổ phần. Đây là cam kết gì?",
          ),
          t("A product reward.", "Phần thưởng bằng sản phẩm."),
          t(
            "A loan with a fixed repayment.",
            "Khoản vay có mức hoàn trả cố định.",
          ),
          t("A share in the business.", "Một phần sở hữu doanh nghiệp."),
          t(
            "A contribution with nothing promised in return.",
            "Khoản góp không cam kết quyền lợi gì.",
          ),
        ),
      ),
      family("active-close-only", ({ project, goal, paid }) =>
        one(
          t(
            project[0] +
              " must reach a " +
              goal +
              " million VND pledge goal at closing. Pledges peak above the goal but close at " +
              (goal - paid) +
              " million. What happens under the stated all-or-nothing rule?",
            project[1] +
              " phải đạt " +
              goal +
              " triệu đồng cam kết lúc chốt. Số cam kết từng vượt ngưỡng nhưng khi chốt còn " +
              (goal - paid) +
              " triệu. Quy tắc chỉ thu khi đạt mục tiêu xử lý thế nào?",
          ),
          t("No collection is attempted.", "Không tiến hành thu tiền."),
          t(
            "The earlier peak triggers collection.",
            "Mức cao trước đó vẫn kích hoạt thu tiền.",
          ),
          t(
            "The goal is automatically lowered to the amount pledged.",
            "Mục tiêu tự hạ xuống bằng số cam kết.",
          ),
          t(
            "The platform collects the difference from the organizer.",
            "Nền tảng thu phần chênh từ người tổ chức.",
          ),
        ),
      ),
      family("which-fee-base", ({ project, goal, failed }) =>
        one(
          t(
            project[0] +
              " has " +
              goal +
              " million VND pledged. " +
              failed +
              " million fails at collection. The fee is charged only on collected cash. Which is the fee base?",
            project[1] +
              " có " +
              goal +
              " triệu đồng cam kết. Có " +
              failed +
              " triệu không thu được. Chỉ tính phí trên tiền thực thu. Số nào làm căn cứ tính phí?",
          ),
          t(goal - failed + " million VND.", goal - failed + " triệu đồng."),
          t(goal + " million VND.", goal + " triệu đồng."),
          t(failed + " million VND.", failed + " triệu đồng."),
          t(goal + failed + " million VND.", goal + failed + " triệu đồng."),
        ),
      ),
      family("payout-is-not-pledge", ({ project, paid }) =>
        one(
          t(
            project[0] +
              " must pay a supplier deposit " +
              paid +
              " days before the platform pays out. Which report best tests whether it can pay the deposit when due?",
            project[1] +
              " phải đặt cọc trước " +
              paid +
              " ngày so với ngày nền tảng chuyển tiền. Báo cáo nào kiểm tra được có đủ tiền đặt cọc đúng hạn không?",
          ),
          t(
            "A schedule of running cash balances at each payment date.",
            "Bảng số dư tiền lũy kế tại từng ngày thu, chi.",
          ),
          t(
            "Only the projected closing cash balance.",
            "Chỉ số dư tiền dự kiến cuối kỳ.",
          ),
          t(
            "The percentage of the pledge goal reached.",
            "Tỷ lệ tổng cam kết so với mục tiêu.",
          ),
          t(
            "The total number of visitors to the campaign page.",
            "Tổng lượt truy cập trang chiến dịch.",
          ),
        ),
      ),
    ],
    medium: [
      family("equality-and-short-collection", ({ project, goal, failed }) =>
        both(
          t(
            project[0] +
              " closes at exactly its " +
              goal +
              " million VND goal. The rule tests pledges, and " +
              failed +
              " million then fails at collection. Which two statements are correct?",
            project[1] +
              " chốt đúng mục tiêu " +
              goal +
              " triệu đồng. Quy tắc xét cam kết, sau đó có " +
              failed +
              " triệu không thu được. Hai nhận định nào đúng?",
          ),
          t(
            "The threshold permits an attempt to collect.",
            "Đạt ngưỡng nên được tiến hành thu.",
          ),
          t(
            "Settled cash before fees is " + (goal - failed) + " million VND.",
            "Tiền thực thu trước phí là " + (goal - failed) + " triệu đồng.",
          ),
          t(
            "Equality is below the target.",
            "Đúng bằng mục tiêu vẫn tính là dưới ngưỡng.",
          ),
          t(
            "The threshold makes every payment settle.",
            "Đạt ngưỡng bảo đảm mọi khoản đều thu được.",
          ),
        ),
      ),
      family("cash-rebuild", ({ project, paid }) =>
        both(
          t(
            "The dashboard for " +
              project[0] +
              " shows a funded badge and a " +
              paid +
              "% fee on settled payments. Which two source items are needed before calculating cash after delivery?",
            "Bảng của " +
              project[1] +
              " báo đạt mục tiêu và ghi phí " +
              paid +
              "% trên khoản thực thu. Cần hai dữ liệu nào để tính tiền còn lại sau khi giao hàng?",
          ),
          t(
            "Cash that actually settled, excluding failed payments.",
            "Tiền thực thu, không tính các khoản thất bại.",
          ),
          t(
            "The cost of the promised rewards, including fixed setup costs if incurred.",
            "Chi phí thực hiện phần thưởng đã hứa, kể cả chi phí chuẩn bị cố định nếu phát sinh.",
          ),
          t(
            "Follower count instead of reward quantities or costs.",
            "Số người theo dõi thay cho số lượng hoặc chi phí phần thưởng.",
          ),
          t(
            "The organizer's planned profit stated as if already received.",
            "Lợi nhuận dự kiến của người tổ chức, coi như đã thu được.",
          ),
        ),
      ),
      family("distinct-rights-and-timing", ({ project, paid }) =>
        both(
          t(
            project[0] +
              " offers one kit to each paying backer. Delivery is planned for " +
              paid +
              " weeks after payout, and no cash repayment is promised. Which observations follow?",
            "Chiến dịch " +
              project[1] +
              " hứa giao một bộ cho mỗi người đã trả tiền. Dự kiến giao sau ngày nền tảng chuyển tiền " +
              paid +
              " tuần, không hứa hoàn trả tiền theo dạng khoản vay. Hai nhận định nào phù hợp?",
          ),
          t(
            "The kit is the stated reward.",
            "Bộ dụng cụ là phần thưởng đã cam kết.",
          ),
          t(
            "Receiving payout does not prove the kit has been delivered.",
            "Tiền đã về xưởng chưa chứng minh đã giao bộ dụng cụ.",
          ),
          t(
            "The delay to delivery creates a stated interest payment.",
            "Khoảng chờ giao hàng tự tạo ra khoản lãi phải trả.",
          ),
          t(
            "The platform payout itself proves the backer owns shares.",
            "Nền tảng chuyển tiền chứng minh người góp có cổ phần.",
          ),
        ),
      ),
      family("no-launch-and-break-even", ({ project, goal }) =>
        both(
          t(
            project[0] +
              " records zero net cash after the " +
              goal +
              " million VND target was not met. No collections or production occurred. Which two descriptions are supported?",
            project[1] +
              " ghi tiền ròng bằng 0 sau khi không đạt mục tiêu " +
              goal +
              " triệu đồng. Không thu tiền và không sản xuất. Hai cách mô tả nào có căn cứ?",
          ),
          t("The actual collection was zero.", "Thực thu bằng 0."),
          t(
            "The result does not show that production at the proposed scale breaks even.",
            "Kết quả không cho biết sản xuất ở quy mô dự kiến có hòa vốn hay không.",
          ),
          t(
            "The workbook proved unit gross margin exactly zero.",
            "Bảng tính đã chứng minh lãi gộp mỗi bộ đúng bằng 0.",
          ),
          t(
            "The batch was produced without needing working cash.",
            "Xưởng đã sản xuất mà không cần tiền lưu động.",
          ),
        ),
      ),
    ],
    hard: [
      family(
        "supplier-minimum-overrides-unit-quote",
        ({ project: [en, vi], goal, paid }) =>
          both(
            t(
              en +
                " has " +
                (goal - paid) +
                " paid orders. Supplier A must invoice " +
                goal +
                " kits at 300 thousand VND each; B invoices only the paid-order count at the same price. All terms except minimum quantity are identical, and there are no additional sales. Which two statements follow?",
              vi +
                " có " +
                (goal - paid) +
                " đơn đã thu. Nhà cung cấp A tính tiền đủ " +
                goal +
                " bộ, mỗi bộ 300 nghìn đồng; B chỉ tính số đơn đã thu với cùng giá. Mọi điều kiện trừ số lượng tối thiểu đều giống nhau và không có lượt bán khác. Hai nhận định nào đúng?",
            ),
            t(
              "Choosing A commits payment for " +
                paid +
                " kits with no customer assigned.",
              "Chọn A phải trả thêm " + paid + " bộ chưa có người mua.",
            ),
            t(
              "B's invoice is " + paid * 300 + " thousand lower.",
              "Hóa đơn B thấp hơn " + paid * 300 + " nghìn.",
            ),
            t(
              "Both invoices are equal because unit prices match.",
              "Hai hóa đơn bằng nhau vì cùng giá mỗi bộ.",
            ),
            t(
              "The unassigned kits already generated cash for A's order.",
              "Các bộ chưa có khách đã tạo tiền để trả đơn A.",
            ),
          ),
      ),
      family("match-after-the-invoice", ({ project: [en, vi], goal, paid }) =>
        both(
          t(
            en +
              " has " +
              goal +
              " million in usable cash and a bill of " +
              (goal + paid) +
              " million due today. A verified sponsor match of " +
              (paid + 2) +
              " million arrives tomorrow. No other money is available today. Which two statements are true?",
            vi +
              " có " +
              goal +
              " triệu dùng được và hóa đơn " +
              (goal + paid) +
              " triệu đến hạn hôm nay. Tiền đối ứng đã xác nhận " +
              (paid + 2) +
              " triệu về ngày mai. Hôm nay không còn nguồn khác. Hai nhận định nào đúng?",
          ),
          t(
            "The bill is short by " + paid + " million at its due time.",
            "Tại hạn trả còn thiếu " + paid + " triệu.",
          ),
          t(
            "The later sponsor money does not by itself solve the earlier gap.",
            "Riêng khoản tài trợ về sau không bù được khoản thiếu trước đó.",
          ),
          t(
            "A verified commitment is the same as cash available today.",
            "Cam kết đã xác nhận bằng tiền dùng được hôm nay.",
          ),
          t(
            "The deadline can be moved without the supplier's agreement.",
            "Có thể dời hạn mà không cần nhà cung cấp đồng ý.",
          ),
        ),
      ),
      family("earmarked-cash-gap", ({ project, goal, paid, failed }) =>
        both(
          t(
            project[0] +
              " has " +
              goal +
              " million VND flexible and " +
              (paid + failed) +
              " million limited to training. Training costs " +
              paid +
              " million and tooling costs " +
              (goal + failed) +
              " million on the same day. No permission to move funds. Which two statements are true?",
            project[1] +
              " có " +
              goal +
              " triệu đồng dùng linh hoạt và " +
              (paid + failed) +
              " triệu chỉ dùng cho đào tạo. Cùng ngày phải chi " +
              paid +
              " triệu cho đào tạo và " +
              (goal + failed) +
              " triệu tiền khuôn. Chưa được đổi mục đích. Hai nhận định nào đúng?",
          ),
          t(
            "Total cash equals the two bills.",
            "Tổng tiền bằng đúng hai khoản phải trả.",
          ),
          t(
            "Tooling still lacks " +
              failed +
              " million of money permitted for that use.",
            "Vẫn thiếu " + failed + " triệu được phép dùng cho tiền khuôn.",
          ),
          t(
            "Tooling is funded if the campaign records a single balance.",
            "Nếu ghi một số dư chung thì đủ tiền khuôn.",
          ),
          t(
            "Spending the training amount removes the restriction on the rest.",
            "Chi xong tiền đào tạo thì phần còn lại tự hết hạn chế.",
          ),
        ),
      ),
      family("physical-capacity-vs-order-budget", ({ project, goal, paid }) =>
        both(
          t(
            project[0] +
              " can finish " +
              goal +
              " kits by the deadline. The draft offers " +
              (goal - paid) +
              " single orders and " +
              paid +
              " pair orders. The draft shows enough money to pay production costs. Which two statements are supported?",
            project[1] +
              " làm xong tối đa " +
              goal +
              " bộ trước hạn. Bản chào dự kiến " +
              (goal - paid) +
              " gói một bộ và " +
              paid +
              " gói hai bộ. Ngân sách dự kiến đủ trả chi phí sản xuất. Hai nhận định nào có căn cứ?",
          ),
          t("The mix has " + goal + " orders.", "Cơ cấu có " + goal + " đơn."),
          t(
            "It exceeds production capacity by " + paid + " kits.",
            "Số bộ phải giao vượt năng lực " + paid + " bộ.",
          ),
          t(
            "The funding surplus means every kit can be finished on time.",
            "Dư tiền nghĩa là mọi bộ đều làm xong đúng hạn.",
          ),
          t(
            "Subtract the number of pair orders from the single-order count to get kits promised.",
            "Lấy số gói một bộ trừ số gói hai bộ để ra số bộ phải giao.",
          ),
        ),
      ),
      family(
        "reconcile-refund-and-transfer",
        ({ project, goal, paid, failed }) =>
          both(
            t(
              project[0] +
                " collected " +
                goal +
                " million VND on the platform after payment failures. A refund of " +
                failed +
                " million was recorded before cutoff and " +
                paid +
                " million was paid to the workshop. Which two treatments are correct for the platform balance?",
              project[1] +
                " đã thực thu " +
                goal +
                " triệu đồng trên nền tảng sau các khoản thu thất bại. Trước mốc chốt đã hoàn " +
                failed +
                " triệu và đã chuyển " +
                paid +
                " triệu cho xưởng. Hai cách xử lý nào đúng khi tính số dư trên nền tảng?",
            ),
            t(
              "Deduct the refund from the amount still held on the platform.",
              "Trừ khoản hoàn khỏi tiền còn trên nền tảng.",
            ),
            t(
              "Deduct the payout from the platform balance, without treating it as a new backer contribution.",
              "Trừ khoản chuyển khỏi số dư trên nền tảng, không tính thành khoản góp mới.",
            ),
            t(
              "Add the payout to platform collections because the workshop received it.",
              "Cộng khoản chuyển vào tiền thực thu trên nền tảng vì xưởng đã nhận.",
            ),
            t(
              "Subtract the original failures from cash already stated as collected.",
              "Trừ tiếp khoản thanh toán thất bại khỏi số tiền đã ghi là thực thu.",
            ),
          ),
      ),
      family("timing-with-positive-close", ({ project, paid, failed }) =>
        both(
          t(
            project[0] +
              " has " +
              paid +
              " million VND available. A deposit of " +
              (paid + failed) +
              " million is due before payout, but closing cash is expected to be positive. Which two actions address the gap directly?",
            project[1] +
              " có sẵn " +
              paid +
              " triệu đồng. Trước ngày chuyển tiền phải đặt cọc " +
              (paid + failed) +
              " triệu, nhưng dự kiến cuối kỳ vẫn dư. Hai cách nào xử lý trực tiếp khoản thiếu?",
          ),
          t(
            "Negotiate to pay the bill after the platform payout and confirm the date.",
            "Thương lượng trả sau ngày nền tảng chuyển tiền và xác nhận đúng hạn.",
          ),
          t(
            "Arrange funds of at least " +
              failed +
              " million VND available before the bill, ignoring financing costs.",
            "Chuẩn bị ít nhất " +
              failed +
              " triệu đồng có thể dùng trước hạn trả, chưa tính chi phí huy động.",
          ),
          t(
            "Replace the negative interim balance with the positive ending balance.",
            "Lấy số dư cuối kỳ dương thay cho số dư tạm thời bị âm.",
          ),
          t(
            "Treat the displayed pledges as cash in the bank today.",
            "Coi số cam kết hiển thị là tiền đã có trong tài khoản.",
          ),
        ),
      ),
      family("isolate-the-fee-change", ({ project, paid }) =>
        both(
          t(
            "To test just the fee for " +
              project[0] +
              ", reduce it from " +
              (paid + 1) +
              "% to " +
              paid +
              "%. Keep payments and reward commitments fixed. Which two quantities should be identical before and after?",
            "Chỉ kiểm tra tác động của phí với " +
              project[1] +
              ": giảm từ " +
              (paid + 1) +
              "% xuống " +
              paid +
              "%. Giữ nguyên khoản thanh toán và cam kết giao hàng. Hai số nào không đổi?",
          ),
          t("Cash collected before fees.", "Tiền thực thu trước phí."),
          t("The fulfillment budget.", "Ngân sách thực hiện phần thưởng."),
          t(
            "The fee amount, if cash collected is positive.",
            "Tiền phí, nếu thực thu dương.",
          ),
          t(
            "The remainder after fees and fulfillment, if cash collected is positive.",
            "Tiền còn lại sau phí và giao hàng, nếu thực thu dương.",
          ),
        ),
      ),
      family("pressure-test-small-surplus", ({ project, paid }) =>
        both(
          t(
            project[0] +
              " has a " +
              paid +
              " million VND surplus in its base case. The supplier quote has not been confirmed and costs rise with the number of rewards. Which two steps make a launch decision more defensible?",
            project[1] +
              " dư " +
              paid +
              " triệu đồng theo phương án gốc. Chưa xác nhận báo giá nhà cung cấp và chi phí tăng theo số bộ phải giao. Hai bước nào giúp quyết định mở chiến dịch có căn cứ hơn?",
          ),
          t(
            "Recalculate on a higher unit-cost scenario while holding the other inputs fixed.",
            "Tính lại với chi phí mỗi bộ cao hơn, giữ các đầu vào còn lại.",
          ),
          t(
            "Obtain a supplier quote and reconcile when each payment is due.",
            "Xin báo giá nhà cung cấp và đối chiếu hạn trả từng khoản.",
          ),
          t(
            "Assume uncollected pledges cover the supplier overrun.",
            "Giả định khoản chưa thu được sẽ bù phần vượt chi của nhà cung cấp.",
          ),
          t(
            "Treat one positive forecast as a proof of profitability under every scenario.",
            "Coi một dự toán dương là bằng chứng phương án nào cũng có lãi.",
          ),
        ),
      ),
      family(
        "compare-collection-rules-correctly",
        ({ project, goal, paid, failed }) =>
          both(
            t(
              project[0] +
                " ends at " +
                (goal - paid) +
                " million VND, below its " +
                goal +
                " million goal. If charges are attempted, " +
                failed +
                " million fails. Compare all-or-nothing (no charges below goal) with keep-it-all. Which two statements hold?",
              project[1] +
                " chốt " +
                (goal - paid) +
                " triệu đồng, dưới mục tiêu " +
                goal +
                " triệu. Nếu thu thì " +
                failed +
                " triệu không thu được. So quy tắc chỉ thu khi đạt mục tiêu với quy tắc vẫn thu dưới ngưỡng. Hai nhận định nào đúng?",
            ),
            t(
              "The all-or-nothing plan collects nothing.",
              "Phương án chỉ thu khi đạt mục tiêu không thu đồng nào.",
            ),
            t(
              "The keep-it-all plan collects " +
                (goal - paid - failed) +
                " million before fees; this does not show that delivery is affordable.",
              "Phương án vẫn thu dưới ngưỡng thực thu " +
                (goal - paid - failed) +
                " triệu trước phí; chưa biết có đủ tiền giao hàng không.",
            ),
            t(
              "Both plans collect the displayed pledge total.",
              "Cả hai phương án thu đủ số cam kết hiển thị.",
            ),
            t(
              "The fees alone determine whether the pledge threshold is met.",
              "Chỉ riêng phí quyết định có đạt ngưỡng cam kết không.",
            ),
          ),
      ),
      family(
        "stretch-cost-includes-earlier-orders",
        ({ project: [en, vi], goal, paid }) => {
          const earlier = goal;
          const added = goal / 5;
          const totalCost = paid * (earlier + added);
          const extraContribution = totalCost - 50;
          return both(
            t(
              en +
                " reaches a stretch target with " +
                earlier +
                " earlier paid orders and " +
                added +
                " new ones. The new orders leave " +
                extraContribution +
                " thousand VND after their usual costs. Each paid order is eligible for an extra item costing " +
                paid +
                " thousand. Which two statements describe the change?",
              vi +
                " đạt mốc mở rộng với " +
                earlier +
                " đơn cũ đã trả và " +
                added +
                " đơn mới. Các đơn mới còn " +
                extraContribution +
                " nghìn đồng sau chi phí thường. Mỗi đơn đã trả được thêm một món giá " +
                paid +
                " nghìn. Hai nhận định nào mô tả đúng thay đổi?",
            ),
            t(
              "The extra items cost " + totalCost + " thousand in total.",
              "Tổng chi cho món thêm là " + totalCost + " nghìn.",
            ),
            t(
              "The plan leaves 50 thousand less after the new obligation.",
              "Sau khi tính nghĩa vụ mới, phần còn lại giảm 50 nghìn.",
            ),
            t(
              "The extra items cost only " + added * paid + " thousand.",
              "Chi cho món thêm chỉ là " + added * paid + " nghìn.",
            ),
            t(
              "Earlier orders are never eligible for a stretch reward.",
              "Đơn cũ không bao giờ được nhận phần thưởng mở rộng.",
            ),
          );
        },
      ),
      family("dated-supplier-credit", ({ project: [en, vi], paid, failed }) => {
        const cash = paid + 6;
        const due = cash + 2;
        const invoice = 16;
        return both(
          t(
            en +
              " has " +
              cash +
              " million VND in cash and owes " +
              due +
              " tomorrow. A different supplier offers a " +
              failed +
              " credit against its " +
              invoice +
              " invoice due next week. No transfer, other cash flow or invoice change occurs before tomorrow. Which two statements are correct?",
            vi +
              " có " +
              cash +
              " triệu đồng và phải trả " +
              due +
              " vào ngày mai. Nhà cung cấp khác đồng ý giảm " +
              failed +
              " trên hóa đơn " +
              invoice +
              " đến hạn tuần sau. Trước ngày mai không chuyển tiền, không có dòng tiền khác và không đổi hóa đơn đến hạn ngày mai. Hai nhận định nào đúng?",
          ),
          t(
            "Tomorrow's cash gap is still 2 million.",
            "Ngày mai vẫn thiếu 2 triệu.",
          ),
          t(
            "The next-week invoice becomes " + (invoice - failed) + " million.",
            "Hóa đơn tuần sau còn " + (invoice - failed) + " triệu.",
          ),
          t(
            "Cash increases by " + failed + " today.",
            "Tiền mặt hôm nay tăng " + failed + " triệu.",
          ),
          t(
            "The credit reduces the unrelated payment due tomorrow.",
            "Khoản giảm làm số phải trả ngày mai cho bên khác giảm theo.",
          ),
        );
      }),
    ],
    match: [
      [
        t("Donation", "Khoản ủng hộ"),
        t(
          "No goods or financial return promised.",
          "Không cam kết giao hàng hay trả lợi tức.",
        ),
      ],
      [
        t("Reward", "Phần thưởng"),
        t(
          "A product or perk promised on stated terms.",
          "Sản phẩm hoặc quyền lợi theo điều khoản đã nêu.",
        ),
      ],
      [
        t("Loan", "Khoản vay"),
        t(
          "Contractual repayment claim.",
          "Quyền yêu cầu hoàn trả theo hợp đồng.",
        ),
      ],
      [
        t("Equity", "Cổ phần"),
        t(
          "Ownership interest without fixed repayment.",
          "Quyền sở hữu, không cam kết hoàn trả cố định.",
        ),
      ],
      [
        t("Net platform payout", "Tiền nền tảng chuyển sau phí"),
        t(
          "Cash transferred to the organizer after platform deductions.",
          "Tiền chuyển cho người tổ chức sau khi nền tảng khấu trừ.",
        ),
      ],
      [
        t("Close-time pledges", "Tiền cam kết lúc chốt"),
        t(
          "Amount committed when the campaign closes, whether or not payments later clear.",
          "Số còn cam kết khi đóng chiến dịch, bất kể sau đó có thực thu hay không.",
        ),
      ],
    ] satisfies Pair[],
    diagnose: [
      [
        t(
          "A stocked project misses the deadline goal under no-collection terms.",
          "Dự án đã chuẩn bị hàng nhưng không đạt ngưỡng theo điều khoản chưa đạt thì không thu.",
        ),
        t(
          "Report no collection and explain any sunk preparation cost separately.",
          "Ghi không thu tiền và giải thích riêng chi phí chuẩn bị đã bỏ ra.",
        ),
      ],
      [
        t(
          "A spreadsheet uses the goal as the fee base after failed payments.",
          "Bảng tính dùng mục tiêu làm căn cứ tính phí dù có khoản thu thất bại.",
        ),
        t(
          "Use settled cash if the contract specifies that fee basis.",
          "Dùng tiền thực thu nếu điều khoản quy định tính phí trên số đó.",
        ),
      ],
      [
        t(
          "The supplier deposit is due before payout.",
          "Tiền cọc nhà cung cấp đến hạn trước khi nền tảng chuyển tiền.",
        ),
        t(
          "Find the minimum running balance and align the dates or fund the gap.",
          "Tìm số dư thấp nhất, rồi dời lịch phù hợp hoặc bù khoản thiếu.",
        ),
      ],
      [
        t(
          "The campaign expects higher unit costs but unchanged reward commitments.",
          "Xưởng dự kiến chi phí mỗi bộ tăng nhưng giữ nguyên số bộ phải giao.",
        ),
        t(
          "Run a unit-cost sensitivity at the same quantity.",
          "Thử độ nhạy theo chi phí mỗi bộ với đúng số lượng cũ.",
        ),
      ],
      [
        t(
          "A product reward was described as an ownership benefit.",
          "Một phần thưởng bằng sản phẩm bị mô tả thành quyền sở hữu.",
        ),
        t(
          "Read the agreement for a share issuance or other ownership clause.",
          "Tra hợp đồng xem có điều khoản phát hành cổ phần hay quyền sở hữu khác không.",
        ),
      ],
      [
        t(
          "A chart shows end-of-day pledged cash, but withdrawals can occur before the cutoff.",
          "Biểu đồ ghi tổng cam kết cuối ngày, nhưng người góp có thể rút trước lúc chốt.",
        ),
        t(
          "Use the value at the exact contractual deadline for the threshold.",
          "Dùng đúng số cam kết tại hạn quy định để so ngưỡng.",
        ),
      ],
    ] satisfies Pair[],
  },
);

export function crowdOpeningReview() {
  return composeAssessment(
    crowdOpeningBank.id + "-review",
    [crowdOpeningBank],
    "SECTION_REVIEW",
  );
}
