import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { crowdLending } from "./lending";
import { crowdCourseId, t } from "./model";

const cases = [
  { name: t("a tool workshop", "xưởng dụng cụ"), principal: 100, fee: 4 },
  { name: t("a lamp maker", "xưởng đèn"), principal: 80, fee: 3 },
  { name: t("a bike shop", "tiệm xe đạp"), principal: 60, fee: 2 },
  { name: t("a cabinet maker", "xưởng tủ"), principal: 120, fee: 5 },
  { name: t("a repair shop", "tiệm sửa đồ"), principal: 50, fee: 1 },
] as const;
const family = (
  key: string,
  build: (item: (typeof cases)[number]) => Choice,
) => ({
  key,
  cases: cases.map(build),
});

export function crowdLendingReview() {
  const pool = analyticsPool(crowdCourseId + "-" + crowdLending.key, {
    easy: [
      family("usable-cash", ({ name, principal, fee }) =>
        one(
          t(
            "A loan to " +
              name[0] +
              " has principal " +
              principal +
              " million VND and a " +
              fee +
              " million fee withheld at disbursement. Which number is usable cash at the start?",
            "Khoản vay cho " +
              name[1] +
              " có gốc " +
              principal +
              " triệu đồng và trừ " +
              fee +
              " triệu phí lúc giải ngân. Ban đầu bên vay dùng được bao nhiêu?",
          ),
          t(
            principal - fee + " million VND.",
            principal - fee + " triệu đồng.",
          ),
          t(principal + " million VND.", principal + " triệu đồng."),
          t(
            principal + fee + " million VND.",
            principal + fee + " triệu đồng.",
          ),
          t(fee + " million VND.", fee + " triệu đồng."),
        ),
      ),
      family("read-servicer-role", ({ name }) =>
        one(
          t(
            "A bank provides and retains a loan to " +
              name[0] +
              ". A platform collects payments for it without a guarantee. Who retains the credit loss under these terms?",
            "Ngân hàng cấp vốn và giữ khoản vay cho " +
              name[1] +
              ". Nền tảng thu hộ, không bảo lãnh. Theo điều khoản này, ai chịu tổn thất tín dụng?",
          ),
          t(
            "The bank, as holder of the loan.",
            "Ngân hàng, bên nắm khoản vay.",
          ),
          t(
            "The platform, solely because it collects.",
            "Nền tảng, chỉ vì đứng ra thu hộ.",
          ),
          t(
            "All crowd backers regardless of whether they invest.",
            "Mọi người góp, kể cả người không đầu tư.",
          ),
          t(
            "The workshop's suppliers regardless of their contracts.",
            "Các nhà cung cấp của xưởng, bất kể hợp đồng.",
          ),
        ),
      ),
      family("ignore-unfinished-sale", ({ name }) =>
        one(
          t(
            "A lender lists its loan to " +
              name[0] +
              " for sale, but no buyer has agreed. Which statement is justified?",
            "Bên cho vay chào bán khoản vay của " +
              name[1] +
              " nhưng chưa có ai đồng ý mua. Nhận định nào có căn cứ?",
          ),
          t(
            "There are no realized sale proceeds yet.",
            "Chưa thực nhận tiền bán.",
          ),
          t(
            "The listed price can already pay a bill.",
            "Tiền theo giá chào đã dùng được để trả hóa đơn.",
          ),
          t(
            "The listing guarantees sale before maturity.",
            "Chào bán bảo đảm sẽ bán được trước đáo hạn.",
          ),
          t(
            "The borrower has defaulted because the lender wants to sell.",
            "Bên vay đã vỡ nợ vì bên cho vay muốn bán.",
          ),
        ),
      ),
      family("unchanged-shares", ({ name }) =>
        one(
          t(
            "An investor in " +
              name[0] +
              " buys no more shares when other investors subscribe to a new issue of the same class. What can you conclude?",
            "Một cổ đông của " +
              name[1] +
              " không mua thêm khi người khác mua cổ phần mới cùng loại. Có thể kết luận gì?",
          ),
          t(
            "The investor's ownership percentage falls.",
            "Tỷ lệ sở hữu của cổ đông giảm.",
          ),
          t(
            "The investor already realized a cash loss.",
            "Cổ đông đã thực lỗ tiền mặt.",
          ),
          t(
            "The company now owes the investor fixed annual interest.",
            "Doanh nghiệp nay phải trả lãi cố định mỗi năm cho cổ đông.",
          ),
          t(
            "The number of shares the investor holds falls.",
            "Số cổ phần người đó nắm giữ giảm.",
          ),
        ),
      ),
    ],
    medium: [
      family("select-return-components", ({ name, principal }) =>
        both(
          t(
            "A lender invests " +
              principal +
              " million VND for one year in " +
              name[0] +
              ". At year-end it receives cash after servicing fees. Which two amounts belong in a one-period realized return calculation?",
            "Bên cho vay bỏ " +
              principal +
              " triệu đồng trong một năm cho " +
              name[1] +
              ". Cuối năm nhận tiền sau phí quản lý. Hai số nào cần cho phép tính tỷ suất thực tế một kỳ?",
          ),
          t("Actual receipt after the fees.", "Số tiền thực nhận sau phí."),
          t(
            "Original cash invested by the lender.",
            "Số tiền bên cho vay đã bỏ ra ban đầu.",
          ),
          t(
            "Advertised interest replacing the actual receipt.",
            "Lãi công bố thay cho số thực nhận.",
          ),
          t(
            "The borrower's sales as the lender's principal.",
            "Doanh số bên vay dùng làm tiền gốc bên cho vay.",
          ),
        ),
      ),
      family("liquidity-before-due", ({ name, fee }) =>
        both(
          t(
            "A bill at " +
              name[0] +
              " is due in month 2; a scheduled receipt of " +
              fee +
              " million VND is due in month 3. Which two statements hold when the receipt is not transferable?",
            "Hóa đơn của " +
              name[1] +
              " đến hạn tháng 2; khoản phải thu " +
              fee +
              " triệu đồng đến hạn tháng 3. Nếu khoản đó không chuyển nhượng được, hai nhận định nào đúng?",
          ),
          t(
            "The month 3 receipt is not cash available for the month 2 bill.",
            "Khoản thu tháng 3 chưa phải tiền dùng được cho hóa đơn tháng 2.",
          ),
          t(
            "Check other available cash and the bill date before committing to pay.",
            "Kiểm tra tiền có sẵn khác và hạn hóa đơn trước khi cam kết trả.",
          ),
          t(
            "The late date alone proves the receivable is worthless.",
            "Chỉ ngày thu muộn đủ chứng minh khoản phải thu không còn giá trị.",
          ),
          t(
            "Count the same receipt in both months.",
            "Tính khoản đó vào cả hai tháng.",
          ),
        ),
      ),
      family("keep-principal-issued-separate", ({ name, principal }) =>
        both(
          t(
            "At " +
              name[0] +
              ", an equity offer invites a " +
              principal +
              " million VND contribution but promises no buyback. Which two checks are appropriate?",
            "Phương án cổ phần của " +
              name[1] +
              " mời góp " +
              principal +
              " triệu đồng nhưng không hứa mua lại. Hai bước kiểm tra nào phù hợp?",
          ),
          t(
            "Read the shareholder rights and terms of future share issuance.",
            "Đọc quyền cổ đông và điều kiện phát hành thêm.",
          ),
          t(
            "Check whether and how the shares could actually be resold.",
            "Kiểm tra có bán lại được cổ phần hay không, và bằng cách nào.",
          ),
          t(
            "Assume the full contribution will be repaid at a fixed date.",
            "Giả định sẽ được trả đủ tiền góp vào một ngày cố định.",
          ),
          t(
            "Treat the advertised valuation as cash already received.",
            "Coi định giá công bố là tiền đã nhận.",
          ),
        ),
      ),
      family("named-borrowers-share-risk", ({ name, principal }) =>
        both(
          t(
            "A lender has " +
              principal +
              " million VND allocated to several borrowers including " +
              name[0] +
              ". Two depend on the same customer. Which two checks matter for a joint shock?",
            "Một bên cho vay phân bổ " +
              principal +
              " triệu đồng cho nhiều bên, có " +
              name[1] +
              ". Hai bên cùng phụ thuộc một khách hàng. Hai điều nào cần kiểm tra nếu có cú sốc chung?",
          ),
          t(
            "How much principal is exposed through both borrowers.",
            "Có bao nhiêu vốn gốc chịu tác động qua cả hai bên.",
          ),
          t(
            "The recovery assumption if both default together.",
            "Giả định thu hồi nếu cả hai cùng vỡ nợ.",
          ),
          t(
            "Only the total count of borrowers, regardless of size.",
            "Chỉ đếm số bên vay, không xét số tiền.",
          ),
          t(
            "Whether different borrower names make simultaneous default impossible.",
            "Tên bên vay khác nhau có làm họ không thể cùng vỡ nợ không.",
          ),
        ),
      ),
    ],
    hard: [
      family("exposure-before-default", ({ name: [en, vi], principal, fee }) =>
        both(
          t(
            "A draw to " +
              en +
              " is " +
              principal +
              " million. In a default scenario, another " +
              fee +
              " million is drawn first. Default probability is 10% and the loss fraction on defaulted principal is 50%. No interest is in scope. Which two conclusions follow?",
            "Khoản đã rút của " +
              vi +
              " là " +
              principal +
              " triệu. Trong tình huống vỡ nợ, bên vay rút thêm " +
              fee +
              " triệu trước đó. Xác suất vỡ nợ là 10%, mất 50% gốc khi vỡ nợ. Không tính lãi. Hai kết luận nào đúng?",
          ),
          t(
            "Exposure at default is " + (principal + fee) + " million.",
            "Dư nợ lúc vỡ nợ là " + (principal + fee) + " triệu.",
          ),
          t(
            "Expected principal loss is 5% of the exposure at default.",
            "Tổn thất gốc kỳ vọng bằng 5% dư nợ lúc vỡ nợ.",
          ),
          t(
            "Expected loss equals the entire exposure because drawing is allowed.",
            "Tổn thất kỳ vọng bằng toàn bộ dư nợ vì được phép rút.",
          ),
          t(
            "The additional draw does not belong in the exposure.",
            "Không tính phần rút thêm vào dư nợ lúc vỡ nợ.",
          ),
        ),
      ),
      family(
        "priority-is-not-a-guarantee",
        ({ name: [en, vi], principal, fee }) =>
          both(
            t(
              "A loan to " +
                en +
                " has a fund with " +
                principal +
                " million senior principal and crowd investors with 30 million junior principal. Costs are already deducted. Only " +
                (principal - fee) +
                " million can be distributed. The contract requires senior principal to be paid first. Which two conclusions follow?",
              "Khoản vay của " +
                vi +
                " có quỹ nắm " +
                principal +
                " triệu gốc ưu tiên và nhóm nhà đầu tư cộng đồng nắm 30 triệu gốc trả sau. Đã trừ chi phí, chỉ còn " +
                (principal - fee) +
                " triệu để chia. Hợp đồng yêu cầu trả hết gốc ưu tiên trước. Hai kết luận nào đúng?",
            ),
            t(
              "The senior fund still loses " + fee + " million of principal.",
              "Quỹ ưu tiên vẫn mất " + fee + " triệu gốc.",
            ),
            t(
              "The junior investors receive zero in this scenario.",
              "Nhóm được trả sau không nhận được tiền trong tình huống này.",
            ),
            t(
              "The senior fund necessarily recovers all of its principal.",
              "Quỹ ưu tiên chắc chắn thu hồi đủ gốc.",
            ),
            t(
              "Each investor class receives a pro-rata share regardless of priority.",
              "Hai nhóm luôn chia theo tỷ lệ vốn dù có thứ tự ưu tiên.",
            ),
          ),
      ),
      family("reprice-versus-stress", ({ name, fee }) =>
        both(
          t(
            "In a worksheet for " +
              name[0] +
              ", lower the assumed default probability by " +
              fee +
              " percentage points. Full and default receipts stay fixed, and full receipt is higher. The stress separately forces default. Which two results follow?",
            "Trong bảng tính cho " +
              name[1] +
              ", giảm giả định xác suất vỡ nợ " +
              fee +
              " điểm phần trăm. Giữ hai mức thu, trong đó trả đủ cho số cao hơn. Kịch bản căng thẳng giả định chắc chắn vỡ nợ. Hai kết quả nào đúng?",
          ),
          t("The expected receipt increases.", "Tiền thu kỳ vọng tăng."),
          t(
            "The forced-default stress receipt does not change.",
            "Số thu trong kịch bản giả định chắc chắn vỡ nợ giữ nguyên.",
          ),
          t(
            "The stress now receives the higher full repayment amount.",
            "Kịch bản căng thẳng nay nhận được số trả đủ cao hơn.",
          ),
          t(
            "The new probability proves the borrower is safer in the real world.",
            "Giả định mới chứng minh bên vay thật an toàn hơn.",
          ),
        ),
      ),
      family("read-first-loss", ({ name, principal }) =>
        both(
          t(
            "A fund covers the first 10 million VND lost on a " +
              principal +
              " million loan to " +
              name[0] +
              ". The remaining loss is shared 70/30, with 70% borne by the fund. Principal loss totals 20 million. Which two loss amounts follow?",
            "Quỹ chịu 10 triệu đồng lỗ đầu tiên của khoản vay " +
              principal +
              " triệu cho " +
              name[1] +
              ". Phần còn lại chia 70/30, quỹ chịu 70%. Tổng lỗ gốc là 20 triệu. Hai số nào đúng?",
          ),
          t("Fund: 17 million VND.", "Quỹ: 17 triệu đồng."),
          t(
            "Individual lenders: 3 million VND.",
            "Bên cho vay cá nhân: 3 triệu đồng.",
          ),
          t("Fund: 14 million VND.", "Quỹ: 14 triệu đồng."),
          t(
            "Individual lenders: zero, because the fund covers all losses.",
            "Cá nhân: không mất gì vì quỹ chịu mọi khoản lỗ.",
          ),
        ),
      ),
      family("timing-and-recovery", ({ name, principal }) =>
        both(
          t(
            "Two workouts on a " +
              principal +
              " million VND loan to " +
              name[0] +
              " recover the same cash amount. One pays at year-end and the other pays a year later. Under a positive discount rate, which two claims are valid?",
            "Hai phương án thu hồi khoản vay " +
              principal +
              " triệu của " +
              name[1] +
              " thu cùng số tiền. Một trả cuối năm, phương án kia trả muộn hơn một năm. Với tỷ lệ chiết khấu dương, hai nhận định nào đúng?",
          ),
          t(
            "The later cash has a lower present value.",
            "Khoản thu muộn có giá trị hiện tại thấp hơn.",
          ),
          t(
            "The later cash is not available at the earlier workout's payment date.",
            "Khoản thu muộn chưa dùng được vào ngày trả của phương án sớm.",
          ),
          t(
            "The same nominal amount gives the same present value regardless of timing.",
            "Cùng số tiền danh nghĩa luôn có cùng giá trị hiện tại dù thu khác ngày.",
          ),
          t(
            "The later payment proves the principal recovered must be smaller.",
            "Trả muộn chứng minh số gốc thu hồi chắc chắn ít hơn.",
          ),
        ),
      ),
      family("count-cash-not-badges", ({ name, fee }) =>
        both(
          t(
            "The platform highlights a popular offering from " +
              name[0] +
              " and shows a " +
              fee +
              "% historical return for a different cohort. Which two checks matter before using that figure in a portfolio comparison?",
            "Nền tảng làm nổi bật đợt gọi vốn của " +
              name[1] +
              " và hiển thị tỷ suất cũ " +
              fee +
              "% của một nhóm khác. Hai bước nào cần làm trước khi dùng con số đó so danh mục?",
          ),
          t(
            "Check treatment of fees, defaults and recoveries in the reported return.",
            "Kiểm tra cách tính phí, vỡ nợ và thu hồi trong tỷ suất đã báo.",
          ),
          t(
            "Compare holding period and cohort scope before treating performance as comparable.",
            "So thời gian nắm giữ và phạm vi nhóm trước khi coi kết quả tương đương.",
          ),
          t(
            "Use popularity to fill missing loss data with zeros.",
            "Dùng độ nổi tiếng để điền 0 cho dữ liệu lỗ còn thiếu.",
          ),
          t(
            "Treat the historical figure as a guarantee for the new offering.",
            "Coi tỷ suất cũ là mức bảo đảm cho đợt mới.",
          ),
        ),
      ),
      family("capped-guarantee-claim-timing", ({ name, principal }) => {
        const recovery = principal * 0.4;
        const cap = principal * 0.2;
        const loss = principal - recovery - cap;
        return both(
          t(
            "A loan to " +
              name[0] +
              " has " +
              principal +
              " million VND principal outstanding. The borrower pays " +
              recovery +
              " today. A guarantor covers 50% of any remaining principal loss, capped at " +
              cap +
              ", payable next month if the claim is accepted in full. Both events are documented. Which two statements are true today?",
            "Khoản vay của " +
              name[1] +
              " còn dư nợ gốc " +
              principal +
              " triệu đồng. Hôm nay thu hồi được " +
              recovery +
              ". Bảo lãnh bù 50% phần gốc còn mất, tối đa " +
              cap +
              ", trả tháng sau nếu hồ sơ được chấp nhận đầy đủ. Cả hai nghiệp vụ đều có chứng từ. Hai nhận định nào đúng tại ngày hôm nay?",
          ),
          t(
            "If the full guarantee pays, the principal loss is " +
              loss +
              " million.",
            "Nếu bảo lãnh được chi đủ, tổn thất gốc là " + loss + " triệu.",
          ),
          t(
            "Only " +
              recovery +
              " million of recovery cash is available today.",
            "Hôm nay mới có " + recovery + " triệu tiền thực thu hồi.",
          ),
          t(
            "No principal is at risk once any guarantee is signed.",
            "Có chữ ký bảo lãnh thì không còn đồng vốn gốc nào có rủi ro.",
          ),
          t(
            "The lender can already spend the guarantor's future payment.",
            "Bên cho vay hôm nay đã có thể chi phần tháng sau bên bảo lãnh mới trả.",
          ),
        );
      }),
      family("partial-installment-distribution", ({ name, principal, fee }) => {
        const interest = 2;
        const duePrincipal = 10;
        const paid = fee + interest + 6;
        return both(
          t(
            "A loan to " +
              name[0] +
              " has " +
              principal +
              " million VND principal outstanding. Today's installment includes " +
              fee +
              " of fees, " +
              interest +
              " of interest and " +
              duePrincipal +
              " of principal. " +
              paid +
              " clears. The contract applies it to fees, then interest, then due principal. What two results belong in the register?",
            "Khoản vay của " +
              name[1] +
              " còn dư nợ gốc " +
              principal +
              " triệu đồng. Kỳ hôm nay gồm " +
              fee +
              " tiền phí, " +
              interest +
              " tiền lãi và " +
              duePrincipal +
              " tiền gốc. Đã thực thu " +
              paid +
              ". Hợp đồng phân bổ vào phí, rồi lãi, rồi gốc đến hạn. Hai kết quả nào cần ghi vào sổ?",
          ),
          t(
            "Outstanding principal is now " + (principal - 6) + " million.",
            "Dư nợ gốc nay còn " + (principal - 6) + " triệu.",
          ),
          t(
            "The original installment still has 4 million of principal due.",
            "Kỳ trả nợ này vẫn thiếu 4 triệu tiền gốc đến hạn.",
          ),
          t(
            "The bank receipt closes every component of the installment.",
            "Có tiền về ngân hàng nên mọi khoản phải trả trong kỳ đều đã đủ.",
          ),
          t(
            "Outstanding principal is now " + (principal - paid) + " million.",
            "Dư nợ gốc nay còn " + (principal - paid) + " triệu.",
          ),
        );
      }),
    ],
    match: [
      [
        t("Usable borrower cash", "Tiền bên vay dùng được"),
        t(
          "Principal less the fee withheld at disbursement.",
          "Tiền gốc trừ phí giữ lại khi giải ngân.",
        ),
      ],
      [
        t("Net lender receipt", "Tiền ròng bên cho vay nhận"),
        t(
          "Payment received after the lender-side deductions.",
          "Tiền thu sau các khoản trừ phía bên cho vay.",
        ),
      ],
      [
        t("Principal loss", "Tổn thất gốc"),
        t(
          "Original principal not recovered.",
          "Phần gốc ban đầu không thu hồi được.",
        ),
      ],
      [
        t("Ownership dilution", "Pha loãng sở hữu"),
        t(
          "A lower share percentage without necessarily selling shares.",
          "Tỷ lệ sở hữu giảm dù không nhất thiết bán cổ phần.",
        ),
      ],
      [
        t("Liquidity gap", "Thiếu tiền đúng hạn"),
        t(
          "Required cash exceeds usable cash on the due date.",
          "Tiền cần chi vượt số dùng được tại hạn trả.",
        ),
      ],
      [
        t("Shared exposure", "Mức phụ thuộc chung"),
        t(
          "Several loans depend on the same source of risk.",
          "Nhiều khoản vay phụ thuộc cùng nguồn rủi ro.",
        ),
      ],
    ] satisfies Pair[],
    diagnose: [
      [
        t(
          "High quoted coupon, low recovery after default",
          "Lãi công bố cao, thu hồi thấp sau vỡ nợ",
        ),
        t(
          "Compute the weighted receipts across the two cash outcomes.",
          "Tính tiền thu theo trọng số của hai kết quả.",
        ),
      ],
      [
        t(
          "App manages collections, bank retains the entire loan",
          "Ứng dụng quản lý thu nợ, ngân hàng giữ toàn bộ khoản vay",
        ),
        t(
          "Check which party owns the claim rather than who operates the website.",
          "Kiểm tra ai nắm quyền đòi nợ, không chỉ ai vận hành trang.",
        ),
      ],
      [
        t(
          "Several different borrowers rely on one supplier",
          "Nhiều bên vay khác nhau cùng phụ thuộc một nhà cung cấp",
        ),
        t(
          "Stress the exposure held by borrowers affected together.",
          "Thử kịch bản với tổng vốn ở các bên cùng chịu tác động.",
        ),
      ],
      [
        t(
          "Paper gains but no completed resale",
          "Có lãi trên giấy nhưng chưa bán được",
        ),
        t(
          "Separate the estimated value from cash available to spend.",
          "Tách giá trị ước tính khỏi tiền có thể chi.",
        ),
      ],
      [
        t(
          "One borrower fee is withheld at the start",
          "Phí bên vay bị giữ lại đầu kỳ",
        ),
        t(
          "Compare repayment to the cash the borrower actually receives.",
          "So tiền phải trả với vốn bên vay thực nhận.",
        ),
      ],
      [
        t(
          "Same number of shares, more shares outstanding",
          "Số cổ phần đang nắm giữ không đổi, tổng cổ phần tăng",
        ),
        t(
          "Recalculate the stake with the new share count.",
          "Tính lại tỷ lệ sở hữu trên tổng cổ phần mới.",
        ),
      ],
    ] satisfies Pair[],
  });
  return composeAssessment(pool.id + "-review", [pool], "SECTION_REVIEW");
}
