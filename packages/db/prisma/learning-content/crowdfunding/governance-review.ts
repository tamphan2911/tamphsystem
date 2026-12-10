import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
} from "../large-scale-data-analytics/review-builder";
import { crowdGovernance } from "./governance";
import { crowdCourseId, t } from "./model";

const cases = [
  {
    name: t("Lamp Workshop", "Xưởng Đèn"),
    cash: 73,
    pending: 8,
    gap: 3,
    capital: 80,
    receipts: 76,
  },
  {
    name: t("River Tools", "Dụng Cụ Sông"),
    cash: 64,
    pending: 7,
    gap: -4,
    capital: 125,
    receipts: 130,
  },
  {
    name: t("Green Stitch", "May Xanh"),
    cash: 86,
    pending: 9,
    gap: 6,
    capital: 150,
    receipts: 135,
  },
  {
    name: t("Oak Shelf", "Kệ Sồi"),
    cash: 59,
    pending: 5,
    gap: -2,
    capital: 200,
    receipts: 214,
  },
  {
    name: t("North Repair", "Sửa Đồ Bắc"),
    cash: 91,
    pending: 12,
    gap: 7,
    capital: 250,
    receipts: 230,
  },
] as const;
const family = (
  key: string,
  build: (item: (typeof cases)[number]) => Choice,
) => ({
  key,
  cases: cases.map(build),
});
const amount = (n: number) => t(n + " million VND.", n + " triệu đồng.");
const signedRate = (capital: number, receipts: number) =>
  ((receipts - capital) * 100) / capital;
const pct = (n: number) => t(n + "%.", n + "%.");

export function crowdGovernanceReview() {
  const pool = analyticsPool(crowdCourseId + "-" + crowdGovernance.key, {
    easy: [
      family("same-cutoff", ({ name: [en, vi], cash, pending }) =>
        one(
          t(
            en +
              ": provider cash is " +
              cash +
              " million VND. The ledger has already deducted a documented " +
              pending +
              " million payout still pending at the provider. What provider amount should be compared to the ledger?",
            vi +
              ": bên thanh toán hiển thị " +
              cash +
              " triệu đồng. Sổ đã trừ khoản chuyển " +
              pending +
              " triệu có chứng từ nhưng bên thanh toán vẫn đang xử lý. Dùng số nào ở bên thanh toán để so với sổ?",
          ),
          amount(cash - pending),
          amount(cash),
          amount(cash + pending),
          amount(pending),
        ),
      ),
      family("approval-owner", ({ name: [en, vi] }) =>
        one(
          t(
            en +
              "'s assigned approver owns a stake in its supplier and has disclosed it. The policy requires an independent decision. Who should authorize the release?",
            "Người được giao duyệt chi cho " +
              vi +
              " có cổ phần ở bên cung cấp và đã khai báo. Quy chế yêu cầu quyết định độc lập. Ai nên duyệt?",
          ),
          t(
            "An authorized reviewer without the interest.",
            "Người có thẩm quyền và không có lợi ích liên quan.",
          ),
          t(
            "The assigned approver, now that the interest is known.",
            "Người ban đầu, vì lợi ích đã được khai báo.",
          ),
          t(
            "The supplier receiving the money from the workshop.",
            "Nhà cung cấp nhận tiền từ xưởng.",
          ),
          t(
            "The campaign manager who requested the payout.",
            "Người điều hành chiến dịch đã yêu cầu chi.",
          ),
        ),
      ),
      family("approve-not-paid", ({ name: [en, vi] }) =>
        one(
          t(
            "Foundry approves a refund for " +
              en +
              ", but the provider still shows pending. Which status should support report?",
            "Foundry đã duyệt hoàn tiền cho " +
              vi +
              " nhưng bên thanh toán vẫn báo đang xử lý. Bộ phận hỗ trợ nên báo trạng thái gì?",
          ),
          t(
            "Approved; the refund has not been confirmed complete.",
            "Đã duyệt; chưa xác nhận hoàn tất.",
          ),
          t(
            "Paid; approval and settlement mean the same thing.",
            "Đã trả; duyệt và thanh toán là một.",
          ),
          t(
            "Denied; any pending refund counts as a rejection.",
            "Đã từ chối; hoàn tiền đang chờ là từ chối.",
          ),
          t(
            "Removed from the log; only completed refunds are recorded.",
            "Xóa khỏi hồ sơ; chỉ ghi khoản đã hoàn tất.",
          ),
        ),
      ),
      family("public-rule", ({ name: [en, vi] }) =>
        one(
          t(
            "An old offer from " +
              en +
              " is being reviewed for a possible public reporting obligation. Which document should be checked for the rule itself?",
            "Cần kiểm tra nghĩa vụ báo cáo theo pháp luật với một đợt chào mời cũ của " +
              vi +
              ". Xem văn bản nào để biết quy định?",
          ),
          t(
            "The applicable official text in force for that date and activity.",
            "Văn bản chính thức áp dụng cho hoạt động đó tại thời điểm ấy.",
          ),
          t("The current Foundry fee table.", "Bảng phí Foundry hiện nay."),
          t(
            "A screenshot of the campaign's rating.",
            "Ảnh chụp điểm đánh giá chiến dịch.",
          ),
          t(
            "The workshop's internal budget.",
            "Bảng dự toán nội bộ của xưởng.",
          ),
        ),
      ),
    ],
    medium: [
      family("cash-and-approval", ({ name: [en, vi], cash, pending, gap }) =>
        both(
          t(
            en +
              " has provider cash of " +
              cash +
              " million, an outgoing item of " +
              pending +
              " million documented as pending and already deducted in the ledger, and " +
              (cash - pending - gap) +
              " million remaining in the ledger. The original requester also entered the approval, which violates the independent-review rule. Which two observations are supported?",
            vi +
              " có số dư bên thanh toán " +
              cash +
              " triệu; khoản chuyển chờ " +
              pending +
              " triệu có chứng từ và đã trừ trong sổ; sổ còn " +
              (cash - pending - gap) +
              " triệu. Chính người đề nghị lại nhập phê duyệt, trái quy chế duyệt độc lập. Hai nhận định nào đúng?",
          ),
          t(
            "Comparable provider cash minus recorded cash is " +
              gap +
              " million.",
            "Tiền bên thanh toán sau điều chỉnh trừ số ghi sổ là " +
              gap +
              " triệu.",
          ),
          t(
            "An independent reviewer still needs to make the decision.",
            "Vẫn cần người độc lập ra quyết định.",
          ),
          t(
            "The adjusted provider balance matches the ledger exactly.",
            "Điều chỉnh xong thì hai số dư khớp tuyệt đối.",
          ),
          t(
            "Subtract the pending amount from the ledger once more.",
            "Phải trừ thêm khoản đang chờ một lần nữa trong sổ.",
          ),
        ),
      ),
      family("changed-destination", ({ name: [en, vi] }) =>
        both(
          t(
            en +
              " requests a new payout account via a reply to an old email. Cash reconciles, but the new account has not been verified. What two actions protect the review?",
            vi +
              " đề nghị đổi tài khoản nhận qua thư trả lời trong chuỗi email cũ. Tiền đã khớp nhưng tài khoản mới chưa được xác minh. Hai việc nào giúp kiểm soát khoản chuyển?",
          ),
          t(
            "Put the payout on hold and document that the destination is unverified.",
            "Tạm giữ khoản chuyển và ghi lý do tài khoản nhận chưa được xác minh.",
          ),
          t(
            "Verify the request through a trusted contact already on file.",
            "Xác minh qua đầu mối đáng tin cậy đã lưu từ trước.",
          ),
          t(
            "Use the phone number in the new email as sole verification.",
            "Chỉ dùng số điện thoại trong email mới để xác minh.",
          ),
          t(
            "Release the funds because balances agree.",
            "Cho chuyển tiền vì số dư đã khớp.",
          ),
        ),
      ),
      family("cohort-note", ({ name: [en, vi], capital, receipts }) =>
        both(
          t(
            en +
              "'s closed one-year cohort invested " +
              capital +
              " million VND and received " +
              receipts +
              " million net at maturity with no intermediate payments. The published dashboard labeled a 12% contract rate as achieved. Which two corrections are needed?",
            "Nhóm khoản vay một năm của " +
              vi +
              " đã tất toán: đầu tư " +
              capital +
              " triệu đồng, thực thu ròng " +
              receipts +
              " triệu khi đáo hạn, không thu giữa kỳ. Bảng đã phát hành ghi 12% theo hợp đồng là mức đạt được. Hai việc nào cần làm?",
          ),
          t(
            "Report " +
              signedRate(capital, receipts) +
              "% as the realized net result at this cutoff.",
            "Ghi " +
              signedRate(capital, receipts) +
              "% là kết quả ròng thực tế tại ngày chốt này.",
          ),
          t(
            "Notify the original recipients and label 12% as contractual.",
            "Báo lại cho người đã nhận và ghi rõ 12% là mức theo hợp đồng.",
          ),
          t(
            "Show 12% as achieved because that is the agreed interest rate.",
            "Giữ 12% là mức đạt được vì đó là lãi suất đã thỏa thuận.",
          ),
          t(
            "Exclude loans with losses from the original denominator.",
            "Bỏ các khoản bị lỗ khỏi mẫu số ban đầu.",
          ),
        ),
      ),
      family("delivery-evidence", ({ name: [en, vi] }) =>
        both(
          t(
            "A buyer disputes delivery by " +
              en +
              ". Support sees a shipping label and an updated campaign page that changed the promised date. Which two items help verify the original order?",
            "Người mua khiếu nại việc giao hàng của " +
              vi +
              ". Bộ phận hỗ trợ thấy nhãn gửi hàng và trang chiến dịch mới sửa ngày hẹn. Hai chứng từ nào giúp xác minh đơn ban đầu?",
          ),
          t(
            "The accepted order terms and delivery promise at purchase.",
            "Điều khoản và ngày giao đã cam kết khi đặt hàng.",
          ),
          t(
            "Carrier delivery evidence tied to the order reference.",
            "Chứng từ giao hàng của hãng vận chuyển gắn đúng mã đơn.",
          ),
          t(
            "The current page treated as proof of the original promise.",
            "Trang hiện tại được coi là chứng cứ cho cam kết ban đầu.",
          ),
          t(
            "The mere creation of the label treated as proof of receipt.",
            "Việc tạo nhãn gửi được coi là chứng cứ người mua đã nhận.",
          ),
        ),
      ),
    ],
    hard: [
      family("posted-reserve", ({ name: [en, vi], cash, pending }) =>
        both(
          t(
            en +
              " has " +
              cash +
              " million available before reserving a " +
              pending +
              "-million refund. The refund posts in full. No other restrictions or cash changes apply. Which two statements describe the updated partial-release worksheet?",
            vi +
              " có " +
              cash +
              " triệu trước khi dự trù hoàn " +
              pending +
              " triệu. Khoản hoàn được ghi giảm đầy đủ. Không có hạn chế hay dòng tiền khác. Hai nhận định nào đúng với bảng xét chuyển một phần sau cập nhật?",
          ),
          t(
            "Cash after posting is " + (cash - pending) + " million.",
            "Tiền sau ghi giảm là " + (cash - pending) + " triệu.",
          ),
          t(
            "The unpaid refund reserve is now zero.",
            "Dự trù cho khoản hoàn chưa trả nay bằng không.",
          ),
          t(
            "Cash stays unchanged because the refund was only a reserve.",
            "Tiền không đổi vì khoản hoàn chỉ là dự trù.",
          ),
          t(
            "Keep subtracting the refund as unpaid after posting it.",
            "Tiếp tục trừ khoản hoàn như chưa trả sau khi đã ghi giảm.",
          ),
        ),
      ),
      family("auditable-prior-close", ({ name: [en, vi], pending }) =>
        both(
          t(
            en +
              "'s hour-12 cash report was issued at hour 12. A return of " +
              pending +
              " million happened at hour 11 but was recorded at hour 14; a payout happened at hour 13. You correct the hour-12 report at hour 15. Which two statements are true?",
            "Báo cáo tiền của " +
              vi +
              " đến giờ 12 được công bố lúc 12. Một khoản trả về " +
              pending +
              " triệu phát sinh lúc 11 nhưng ghi nhận lúc 14; một khoản chi phát sinh lúc 13. Bạn sửa báo cáo đến giờ 12 vào lúc 15. Hai nhận định nào đúng?",
          ),
          t(
            "Include the late-recorded return in the corrected hour-12 report.",
            "Tính khoản trả về ghi muộn vào bản sửa cho giờ 12.",
          ),
          t(
            "Exclude the hour-13 payout from the corrected hour-12 report.",
            "Không đưa khoản chi giờ 13 vào bản sửa cho giờ 12.",
          ),
          t(
            "Treat recording time as the event window in all versions.",
            "Dùng giờ ghi nhận để thay phạm vi thời gian phát sinh trong mọi bản.",
          ),
          t(
            "Overwrite the original report so it appears that the return was known at hour 12.",
            "Ghi đè bản gốc để trông như đã biết khoản trả về lúc 12.",
          ),
        ),
      ),
      family("aggregate-false-pass", ({ name: [en, vi], pending, cash }) =>
        both(
          t(
            en +
              " and another campaign share a provider account. After the documented pending payout, the pooled total matches. A reference-level audit finds " +
              pending +
              " million wrongly allocated from the second campaign to " +
              en +
              "; the latter requests all " +
              (cash - pending) +
              " million recorded for it. Which two conclusions follow?",
            vi +
              " và một chiến dịch khác dùng chung tài khoản thanh toán. Sau khi điều chỉnh khoản đang chờ có chứng từ thì tổng khớp, nhưng đối chiếu theo mã giao dịch phát hiện " +
              pending +
              " triệu của chiến dịch kia bị ghi nhầm sang " +
              vi +
              ". Chiến dịch này muốn nhận toàn bộ " +
              (cash - pending) +
              " triệu theo sổ. Hai kết luận nào đúng?",
          ),
          t(
            "The request exceeds the corrected allocation by " +
              pending +
              " million.",
            "Số xin chuyển vượt phần thực thuộc chiến dịch " +
              pending +
              " triệu.",
          ),
          t(
            "Correct both campaign assignments using source references before approving.",
            "Sửa số của cả hai chiến dịch theo mã giao dịch gốc trước khi duyệt.",
          ),
          t(
            "Pay the full amount because the pooled total matches.",
            "Chuyển đủ số đã yêu cầu vì tổng chung khớp.",
          ),
          t(
            "The other campaign is unaffected because the provider balance did not change.",
            "Chiến dịch còn lại không bị ảnh hưởng vì số dư bên thanh toán không đổi.",
          ),
        ),
      ),
      family("cutoff-revision", ({ name: [en, vi], capital, receipts }) =>
        both(
          t(
            en +
              " reported its first-year realized net return on " +
              capital +
              " million invested using " +
              receipts +
              " million net receipts at its original cutoff. The following month, a formerly written-off loan unexpectedly returns 10 million. Which two reported results are defensible?",
            vi +
              " báo kết quả ròng năm đầu trên " +
              capital +
              " triệu vốn đầu tư và " +
              receipts +
              " triệu đã thu tại ngày chốt ban đầu. Tháng sau, một khoản đã ghi nhận mất vốn bất ngờ thu hồi 10 triệu. Hai kết quả nào có căn cứ?",
          ),
          t(
            "Keep the original first-year net return at " +
              signedRate(capital, receipts) +
              "%.",
            "Giữ tỷ suất ròng của năm đầu là " +
              signedRate(capital, receipts) +
              "%.",
          ),
          t(
            "Show cumulative net receipts of " +
              (receipts + 10) +
              " million at the later date.",
            "Ghi tiền thu ròng lũy kế " +
              (receipts + 10) +
              " triệu tại ngày chốt sau.",
          ),
          t(
            "Replace the year-one figure using the later receipt without changing the cutoff.",
            "Thay số năm đầu bằng cách cộng khoản thu mới nhưng giữ nguyên ngày chốt.",
          ),
          t(
            "Backdate the cash movement so the dashboard appears to reconcile.",
            "Ghi lùi ngày khoản thu để bảng có vẻ khớp.",
          ),
        ),
      ),
      family("dual-block", ({ name: [en, vi], cash, pending, gap }) => {
        const recorded = cash - pending - gap;
        return both(
          t(
            en +
              " has " +
              cash +
              " million at the provider, " +
              pending +
              " million outgoing pending already posted in the ledger, and a recorded balance of " +
              recorded +
              " million. It requests " +
              (recorded + 2) +
              " million. Approval, account verification, and dispute checks all pass. Which two independent holds remain?",
            vi +
              " có " +
              cash +
              " triệu ở bên thanh toán, " +
              pending +
              " triệu đang chờ chuyển đi đã ghi giảm trong sổ, và số dư theo sổ " +
              recorded +
              " triệu. Xưởng đề nghị " +
              (recorded + 2) +
              " triệu. Duyệt độc lập, xác minh tài khoản và kiểm tra tranh chấp đều đạt. Hai lý do tạm giữ nào vẫn còn?",
          ),
          t(
            "There is an unexplained cash discrepancy of " +
              Math.abs(gap) +
              " million.",
            "Còn chênh lệch tiền " +
              Math.abs(gap) +
              " triệu chưa giải thích được.",
          ),
          t(
            "The request exceeds the ledger amount by 2 million.",
            "Số đề nghị vượt số theo sổ 2 triệu.",
          ),
          t(
            "There is an unresolved dispute.",
            "Còn tranh chấp chưa giải quyết.",
          ),
          t(
            "The payout destination has not been verified.",
            "Tài khoản nhận chưa được xác minh.",
          ),
        );
      }),
      family("cross-border-fee", ({ name: [en, vi], cash, pending }) =>
        both(
          t(
            "A cross-border offer by " +
              en +
              " shows " +
              cash +
              " million gross and " +
              (cash - pending) +
              " million paid. The statement separately shows a " +
              pending +
              " million platform fee. A newer policy calls similar deductions 'withholding'. Which two conclusions are supported for the older payout?",
            "Đợt chào mời xuyên biên giới của " +
              vi +
              " ghi nhận thu gộp " +
              cash +
              " triệu, trả " +
              (cash - pending) +
              " triệu. Sao kê ghi riêng phí nền tảng " +
              pending +
              " triệu. Quy chế mới gọi khoản trừ tương tự là 'khấu trừ'. Hai kết luận nào có căn cứ cho khoản trả cũ?",
          ),
          t(
            "The old payment reconciles using the service fee observed in its statement.",
            "Khoản trả cũ khớp khi trừ phí dịch vụ ghi trên sao kê của khoản đó.",
          ),
          t(
            "The newer wording alone does not establish a tax duty for the old transaction.",
            "Chỉ cách gọi trong bản mới không xác định được nghĩa vụ thuế của giao dịch cũ.",
          ),
          t(
            "The entire deduction is proven to have been remitted as tax.",
            "Có chứng cứ toàn bộ khoản trừ đã nộp thành thuế.",
          ),
          t(
            "Apply the newer policy retroactively without checking the dates or applicable text.",
            "Áp quy chế mới cho giao dịch cũ mà không kiểm tra ngày hoặc văn bản áp dụng.",
          ),
        ),
      ),
      family(
        "confirmed-overlap-in-reserves",
        ({ name: [en, vi], cash, pending }) => {
          const disputed = pending + 5;
          const overlap = pending - 2;
          const reserved = disputed + pending - overlap;
          return both(
            t(
              en +
                " has " +
                cash +
                " million VND before reserves. Open disputes require " +
                disputed +
                " and unpaid refunds require " +
                pending +
                ". Order records show " +
                overlap +
                " refers to exactly the same obligation on both lists. Which two values follow before authorization?",
              vi +
                " có " +
                cash +
                " triệu đồng trước khi giữ tiền. Tranh chấp cần giữ " +
                disputed +
                " và khoản hoàn chưa trả cần giữ " +
                pending +
                ". Chứng từ theo đơn xác nhận có " +
                overlap +
                " là cùng một nghĩa vụ ở hai danh sách. Hai số nào đúng trước bước phê duyệt?",
            ),
            t(
              "Combined reserve: " + reserved + ".",
              "Tổng cần giữ: " + reserved + ".",
            ),
            t(
              "Cash ceiling: " + (cash - reserved) + ".",
              "Mức tiền tối đa có thể dùng: " + (cash - reserved) + ".",
            ),
            t(
              "Combined reserve: " + (disputed + pending) + ".",
              "Tổng cần giữ: " + (disputed + pending) + ".",
            ),
            t(
              "Cash ceiling: " + (cash - disputed) + ".",
              "Mức tiền tối đa có thể dùng: " + (cash - disputed) + ".",
            ),
          );
        },
      ),
      family(
        "queued-payouts-consume-approval",
        ({ name: [en, vi], cash, pending }) => {
          const paid = 12;
          const headroom = cash - pending - paid;
          return both(
            t(
              "For one obligation, " +
                en +
                " has an authority cap of " +
                cash +
                " million VND. It has paid " +
                paid +
                " and another " +
                pending +
                " is already approved and waiting. The new request is " +
                (headroom + 2) +
                ". No cancellations or other payments are expected. Which two statements are correct?",
              "Với một nghĩa vụ, " +
                vi +
                " được duyệt chi tối đa " +
                cash +
                " triệu đồng. Đã trả " +
                paid +
                " và còn " +
                pending +
                " đã duyệt đang chờ chuyển. Đề nghị mới là " +
                (headroom + 2) +
                ". Không dự kiến hủy lệnh hay chi khoản nào khác. Hai nhận định nào đúng?",
            ),
            t(
              "There is " + headroom + " million of authority remaining.",
              "Hạn mức còn " + headroom + " triệu.",
            ),
            t(
              "Settling the queued payment alone does not increase the remaining authority.",
              "Chỉ chuyển xong khoản đang chờ không làm tăng hạn mức còn lại.",
            ),
            t(
              "The new request may be paid in full under the original authority.",
              "Có thể chi đủ đề nghị mới theo phê duyệt ban đầu.",
            ),
            t(
              "A queued approval does not count toward the cap until the money leaves.",
              "Khoản đã duyệt đang chờ chưa tính vào hạn mức cho đến khi tiền chuyển đi.",
            ),
          );
        },
      ),
    ],
    match: [
      [
        t(
          "Outgoing payment is already deducted in the ledger but provider status is pending",
          "Sổ đã trừ khoản chuyển nhưng bên thanh toán báo đang xử lý",
        ),
        t("A documented timing difference", "Chênh lệch thời điểm có chứng từ"),
      ],
      [
        t(
          "Director owns stock in the supplier awaiting payment",
          "Giám đốc có cổ phần ở nhà cung cấp đang đợi tiền",
        ),
        t(
          "A financial conflict to disclose and manage",
          "Xung đột lợi ích tài chính cần khai báo và xử lý",
        ),
      ],
      [
        t(
          "Courier label created but no delivery scan",
          "Đã tạo nhãn gửi nhưng chưa có xác nhận giao",
        ),
        t(
          "Shipment preparation, not proof of receipt",
          "Có chuẩn bị gửi, chưa chứng minh đã nhận",
        ),
      ],
      [
        t(
          "All closed loans returned less cash than the cohort originally invested",
          "Nhóm đã tất toán thu về ít tiền hơn vốn bỏ ra",
        ),
        t(
          "A realized net loss for that cohort",
          "Khoản lỗ ròng thực tế của nhóm",
        ),
      ],
      [
        t(
          "Platform help page sets a manual hold procedure",
          "Trang trợ giúp quy định quy trình tạm giữ thủ công",
        ),
        t(
          "An operating policy, not proof of a public legal duty",
          "Quy chế vận hành, không chứng minh có nghĩa vụ pháp lý",
        ),
      ],
      [
        t(
          "Provider posts a completed refund with the original payment reference",
          "Bên thanh toán ghi khoản hoàn tất gắn mã thanh toán gốc",
        ),
        t(
          "Evidence that this refund was processed",
          "Chứng từ khoản hoàn này đã được thực hiện",
        ),
      ],
    ],
    diagnose: [
      [
        t(
          "Grand total agrees but two campaigns trade equal mispostings",
          "Tổng khớp nhưng hai chiến dịch bị ghi nhầm hai khoản đối ứng",
        ),
        t(
          "Trace each assignment to its source and correct both balances",
          "Đối chiếu từng khoản với nguồn rồi sửa số dư của cả hai",
        ),
      ],
      [
        t(
          "Payout destination changes in an unsolicited message",
          "Có tin nhắn bất ngờ yêu cầu đổi tài khoản nhận",
        ),
        t(
          "Hold and verify via an established independent channel",
          "Tạm giữ và xác minh qua kênh độc lập có từ trước",
        ),
      ],
      [
        t(
          "A relative of the approver will benefit from the transfer",
          "Người thân của người duyệt sẽ hưởng lợi từ khoản chuyển",
        ),
        t(
          "Record the conflict and reassign the decision",
          "Ghi xung đột lợi ích và chuyển quyền quyết định",
        ),
      ],
      [
        t(
          "The buyer has an older date than the current campaign page",
          "Ngày người mua được hẹn sớm hơn ngày trên trang chiến dịch hiện tại",
        ),
        t(
          "Retrieve the version accepted for the specific order",
          "Lấy đúng phiên bản đã chấp nhận cho đơn đó",
        ),
      ],
      [
        t(
          "The dashboard was sent to backers with an overstated historical return",
          "Đã gửi bảng phóng đại tỷ suất thực tế cho người góp",
        ),
        t(
          "Correct the dated report and notify the same audience",
          "Đính chính bản báo cáo ghi ngày chốt và báo lại cho đúng nhóm",
        ),
      ],
      [
        t(
          "All evidence passes except a request above recorded available funds",
          "Mọi chứng từ đều đạt trừ số xin chuyển vượt phần có thể dùng theo sổ",
        ),
        t(
          "Hold and reconcile or obtain a revised request within the balance",
          "Tạm giữ để đối chiếu hoặc lấy đề nghị sửa không vượt số dư",
        ),
      ],
    ],
  });
  return composeAssessment(pool.id + "-review", [pool], "SECTION_REVIEW");
}
