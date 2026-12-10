import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import {
  fundingEasyCases,
  fundingHardCases,
  fundingMediumCases,
} from "./funding-review-cases";
import { fintechCourseId, t } from "./model";

export const fundingReview = analyticsPool(fintechCourseId + "-funding", {
  easy: [
    ...fundingEasyCases,
    {
      key: "identify-the-term-or-evidence",
      cases: [
        one(
          t(
            "A venture receives 400 million VND and must repay principal and interest on dated installments. No shares are issued. What is the instrument in this case?",
            "Doanh nghiệp nhận 400 triệu đồng, phải trả gốc và lãi từng kỳ theo lịch. Không phát hành cổ phần. Đây là hình thức nào?",
          ),
          t("Debt financing.", "Vay nợ."),
          t("Primary equity financing.", "Gọi vốn bằng phát hành cổ phần mới."),
          t(
            "A sale of existing founder shares.",
            "Chuyển nhượng cổ phần có sẵn của nhà sáng lập.",
          ),
          t("A nonrepayable grant.", "Khoản tài trợ không hoàn lại."),
        ),
        one(
          t(
            "A founder sells her existing shares privately and receives the sale proceeds herself. What does the company's cash forecast record for this sale?",
            "Nhà sáng lập bán riêng cổ phần đã có và tự nhận tiền bán. Dự báo tiền mặt của doanh nghiệp ghi gì cho giao dịch này?",
          ),
          t(
            "No new company cash from the sale.",
            "Doanh nghiệp không nhận thêm tiền từ giao dịch.",
          ),
          t(
            "The full sale price as new company capital.",
            "Toàn bộ giá bán là vốn mới của doanh nghiệp.",
          ),
          t(
            "A recurring subscription receipt.",
            "Một khoản thu thuê bao định kỳ.",
          ),
          t(
            "A loan repayment due next month.",
            "Một khoản nợ đến hạn tháng sau.",
          ),
        ),
        one(
          t(
            "A proposed grant is reimbursed 45 days after eligible bills have been paid. How should it appear next to those bills in the forecast?",
            "Khoản tài trợ dự kiến chỉ hoàn sau 45 ngày kể từ lúc trả hóa đơn đủ điều kiện. Ghi thế nào trong dự báo thu chi?",
          ),
          t(
            "Put the bills at their due dates and the eligible reimbursement at its expected receipt date.",
            "Ghi hóa đơn theo ngày đến hạn, khoản hoàn đủ điều kiện theo ngày dự kiến nhận.",
          ),
          t(
            "Move all bills to the grant receipt date.",
            "Dời mọi hóa đơn sang ngày nhận tài trợ.",
          ),
          t(
            "Count the entire grant as cash on the application date.",
            "Tính toàn bộ tiền tài trợ vào ngày gửi đơn.",
          ),
          t(
            "Remove the bills because they are reimbursed eventually.",
            "Bỏ hóa đơn vì sau cùng sẽ được hoàn.",
          ),
        ),
        one(
          t(
            "An investor requests approval rights on a new share issue. Which fact determines whether a later issue needs that approval?",
            "Nhà đầu tư yêu cầu quyền chấp thuận khi phát hành cổ phần mới. Thông tin nào quyết định lần phát hành sau có cần quyền đó không?",
          ),
          t(
            "The scope of the agreed clause for that issue.",
            "Phạm vi điều khoản đã thống nhất đối với lần phát hành đó.",
          ),
          t(
            "The company logo on the pitch deck.",
            "Logo doanh nghiệp trên slide gọi vốn.",
          ),
          t(
            "Only whether the investor owns more than half.",
            "Chỉ xem nhà đầu tư có sở hữu quá nửa không.",
          ),
          t(
            "The number of shop owners interviewed for the original product.",
            "Số chủ quầy từng được hỏi về sản phẩm đầu tiên.",
          ),
        ),
        one(
          t(
            "Twelve branches sign up for a free trial; three pay for a one-off training session. What can a pitch count as observed payments?",
            "Mười hai chi nhánh đăng ký thử miễn phí; ba chi nhánh trả phí cho một buổi hướng dẫn. Bài gọi vốn có thể ghi khoản nào đã thu?",
          ),
          t(
            "Three one-off training payments.",
            "Ba khoản phí hướng dẫn một lần.",
          ),
          t("Twelve annual subscriptions.", "Mười hai thuê bao năm."),
          t(
            "Three proven recurring renewals.",
            "Ba lượt gia hạn định kỳ đã xác nhận.",
          ),
          t(
            "A guaranteed 25% annual retention rate.",
            "Tỷ lệ giữ chân năm chắc chắn 25%.",
          ),
        ),
      ],
    },
  ],
  medium: [
    ...fundingMediumCases,
    {
      key: "compare-the-decision-inputs",
      cases: [
        both(
          t(
            "A seed investor adds 1.2 billion VND at 4.8 billion pre-money. Only new shares are issued, with no pool or convertibles. Which two results follow?",
            "Nhà đầu tư hạt giống rót 1,2 tỷ đồng khi định giá trước đầu tư là 4,8 tỷ. Chỉ phát hành cổ phần mới, không có quỹ hay công cụ chuyển đổi. Hai kết quả nào đúng?",
          ),
          t(
            "Post-money valuation is 6 billion VND.",
            "Định giá sau đầu tư là 6 tỷ đồng.",
          ),
          t(
            "The new investor owns 20% on these assumptions.",
            "Nhà đầu tư mới sở hữu 20% theo các giả định này.",
          ),
          t(
            "The new investor owns 25% because 1.2 is divided by 4.8.",
            "Nhà đầu tư mới sở hữu 25% vì lấy 1,2 chia 4,8.",
          ),
          t(
            "The founders receive the entire 1.2 billion in their own accounts.",
            "Nhóm sáng lập nhận cả 1,2 tỷ vào tài khoản cá nhân.",
          ),
        ),
        both(
          t(
            "A company needs a reserve of 25 million VND every month. Before funding, its three projected closing balances are 40, −5, and 8 million VND. Funding arrives before month one and there are no fees. Which two statements follow?",
            "Doanh nghiệp cần dự phòng 25 triệu đồng cuối mỗi tháng. Trước khi gọi vốn, ba số dư cuối tháng là 40, −5 và 8 triệu. Vốn về trước tháng một, không mất phí. Hai nhận định nào đúng?",
          ),
          t(
            "The second month determines the minimum in this schedule.",
            "Tháng thứ hai quyết định mức vốn tối thiểu theo lịch này.",
          ),
          t(
            "The raise must be at least 30 million VND for the modeled balances.",
            "Cần gọi ít nhất 30 triệu đồng để các số dư dự kiến đạt ngưỡng.",
          ),
          t(
            "A raise of 17 million preserves the reserve at every date shown.",
            "Gọi 17 triệu đủ giữ dự phòng tại mọi mốc trong bảng.",
          ),
          t(
            "Only the last balance matters.",
            "Chỉ số dư cuối cùng mới quan trọng.",
          ),
        ),
        both(
          t(
            "One funding proposal offers recruiting support and cash only after acceptance into its program. Which two facts need verification before relying on it?",
            "Một đề nghị hỗ trợ tuyển người và chỉ cấp tiền sau khi dự án được nhận vào chương trình. Cần xác minh hai điều nào trước khi dựa vào đề nghị?",
          ),
          t(
            "What the recruiting support actually commits to deliver.",
            "Chương trình cam kết hỗ trợ tuyển người đến đâu.",
          ),
          t(
            "When money can arrive and what conditions must be met.",
            "Khi nào tiền có thể về và cần đáp ứng điều kiện gì.",
          ),
          t(
            "Whether the offer graphic uses a common typeface.",
            "Hình minh họa đề nghị có dùng kiểu chữ thông dụng không.",
          ),
          t(
            "Whether the project can call an unaccepted offer realized income.",
            "Dự án có thể gọi đề nghị chưa được nhận là tiền đã thu không.",
          ),
        ),
        both(
          t(
            "A pitch reports 18 buyers invited, 11 using a trial and 3 paying an initial service fee. Which two statements accurately describe the evidence?",
            "Bài gọi vốn ghi mời 18 bên mua, 11 bên dùng thử, ba bên trả phí dịch vụ lần đầu. Hai câu nào mô tả đúng bằng chứng?",
          ),
          t(
            "11/18 invited buyers used the trial.",
            "11/18 bên mua được mời đã dùng thử.",
          ),
          t(
            "Three first service fees were recorded; renewal is a separate event.",
            "Đã ghi nhận ba lần trả phí dịch vụ đầu tiên; gia hạn là việc riêng.",
          ),
          t("18 paid accounts were acquired.", "Đã có 18 tài khoản trả phí."),
          t(
            "11 accounts renewed the subscription.",
            "Có 11 tài khoản gia hạn thuê bao.",
          ),
        ),
      ],
    },
  ],
  hard: [
    ...fundingHardCases,
    {
      key: "evaluate-terms-together",
      cases: [
        both(
          t(
            "A board can approve a new transaction with three of five votes. For borrowing over 300 million VND, the fictional agreement also requires Investor A's separate consent. Four directors vote for a 350 million loan, but A has not consented. Which two conclusions follow?",
            "Hội đồng có thể thông qua giao dịch với ba trong năm phiếu. Nếu vay trên 300 triệu đồng, thỏa thuận giả định còn yêu cầu nhà đầu tư A chấp thuận riêng. Bốn thành viên tán thành khoản vay 350 triệu, nhưng A chưa chấp thuận. Hai kết luận nào đúng?",
          ),
          t(
            "The board condition is satisfied.",
            "Đã đáp ứng điều kiện về phiếu hội đồng.",
          ),
          t(
            "The separate consent condition is not yet satisfied.",
            "Chưa đáp ứng điều kiện chấp thuận riêng.",
          ),
          t(
            "A vote by a director appointed by A automatically counts as A's consent.",
            "Phiếu của thành viên do A chỉ định tự động thay chấp thuận của A.",
          ),
          t(
            "A minority investor can never have this right under the stated case.",
            "Theo tình huống đã nêu, nhà đầu tư thiểu số không bao giờ có quyền này.",
          ),
        ),
        both(
          t(
            "An investor paid 2 billion VND and has a fictional 1× non-participating preference or 30% on conversion. Net proceeds for shareholders are 4 billion VND. Which two payouts follow?",
            "Nhà đầu tư rót 2 tỷ đồng và có quyền ưu tiên giả định bằng một lần vốn, không chia thêm, hoặc hưởng 30% nếu chuyển đổi. Số tiền ròng để chia là 4 tỷ đồng. Hai khoản nhận nào đúng?",
          ),
          t("The investor gets 2 billion VND.", "Nhà đầu tư nhận 2 tỷ đồng."),
          t(
            "Other shareholders receive 2 billion VND.",
            "Các cổ đông khác nhận 2 tỷ đồng.",
          ),
          t(
            "The investor gets both the preference and 30% of the original 4 billion.",
            "Nhà đầu tư nhận cả tiền ưu tiên lẫn 30% của 4 tỷ ban đầu.",
          ),
          t(
            "The investment amount is subtracted twice before allocating the remainder.",
            "Khoản đầu tư bị trừ hai lần trước khi chia phần còn lại.",
          ),
        ),
        both(
          t(
            "Founders hold 900,000 shares. An offer adds 100,000 reserved option shares to the pre-money price calculation. Pre-money is 5 billion VND and the investor adds 1 billion VND. Which two results hold under the stated fully diluted setup?",
            "Nhóm sáng lập có 900.000 cổ phần. Đề nghị cộng 100.000 cổ phần dành cho quyền chọn vào số trước đầu tư để tính giá. Định giá trước đầu tư là 5 tỷ đồng, nhà đầu tư rót 1 tỷ. Theo cách tính pha loãng toàn phần đã nêu, hai kết quả nào đúng?",
          ),
          t(
            "The price is 5,000 VND per share.",
            "Giá là 5.000 đồng một cổ phần.",
          ),
          t(
            "The founders hold 75% of the fully diluted post-money total.",
            "Nhóm sáng lập giữ 75% tổng sau đầu tư theo cách tính pha loãng toàn phần.",
          ),
          t(
            "The investor immediately owns the option pool as well as the new shares.",
            "Nhà đầu tư lập tức sở hữu cả quỹ quyền chọn lẫn cổ phần mới.",
          ),
          t(
            "The company has already paid the option grant proceeds to staff.",
            "Doanh nghiệp đã trả tiền cấp quyền chọn cho nhân viên.",
          ),
        ),
        both(
          t(
            "A team needs 40 million VND by month 2 for the agreed reserve. An offer gives 30 million on signing and 40 million after a review in month 3, subject to acceptance. Which two actions address the gap?",
            "Nhóm cần 40 triệu đồng trước cuối tháng 2 để đạt dự phòng đã thống nhất. Đề nghị cấp 30 triệu khi ký và thêm 40 triệu sau đợt rà tháng 3 nếu đạt. Hai việc nào xử lý khoản thiếu?",
          ),
          t(
            "Check how to cover the 10 million gap before relying on the plan.",
            "Kiểm cách bù thiếu 10 triệu trước khi dựa vào kế hoạch.",
          ),
          t(
            "Exclude the conditional second tranche from the month-2 balance.",
            "Không cộng đợt giải ngân thứ hai có điều kiện vào số dư tháng 2.",
          ),
          t(
            "Treat the total 70 million as available on signing.",
            "Coi cả 70 triệu có sẵn khi ký.",
          ),
          t(
            "State the plan meets the reserve because the headline amount is greater than 40 million.",
            "Nói kế hoạch đạt dự phòng vì tổng vốn ghi trên đề nghị lớn hơn 40 triệu.",
          ),
        ),
      ],
    },
  ],
  match: [
    [
      t(
        "A signed agreement lists a second payment that requires acceptance of the pilot report",
        "Thỏa thuận đã ký ghi khoản thứ hai chỉ trả khi báo cáo thử nghiệm được nghiệm thu",
      ),
      t("Conditional tranche", "Đợt giải ngân có điều kiện"),
    ],
    [
      t(
        "A fee is deducted before the loan amount reaches the bank account",
        "Khoản phí bị trừ trước khi tiền vay vào tài khoản",
      ),
      t(
        "A difference between contracted principal and net proceeds",
        "Chênh lệch giữa tiền gốc theo hợp đồng và tiền thực nhận",
      ),
    ],
    [
      t(
        "Issue new shares in exchange for cash paid to the company",
        "Phát hành cổ phần mới và tiền chuyển vào doanh nghiệp",
      ),
      t("Primary equity financing", "Gọi vốn bằng phát hành cổ phần mới"),
    ],
    [
      t(
        "A founder transfers existing shares and receives the price personally",
        "Nhà sáng lập chuyển nhượng cổ phần đã có và tự nhận tiền",
      ),
      t("Secondary share sale", "Chuyển nhượng cổ phần hiện có"),
    ],
    [
      t(
        "A credit agreement lists scheduled principal and interest",
        "Hợp đồng vay ghi lịch trả gốc và lãi",
      ),
      t("Dated cash outflows from borrowing", "Dòng tiền trả nợ theo lịch"),
    ],
    [
      t(
        "The founder uses available resources and early customer receipts",
        "Nhà sáng lập dùng nguồn lực sẵn có và tiền thực thu từ khách đầu tiên",
      ),
      t("Bootstrapping", "Tự xoay vốn"),
    ],
  ],
  diagnose: [
    [
      t(
        "Counts money limited to equipment as coverage for payroll",
        "Tính khoản chỉ được mua thiết bị vào tiền trả lương",
      ),
      t(
        "Separate the restriction and recompute unrestricted cash",
        "Tách khoản bị giới hạn mục đích rồi tính lại tiền dùng chung",
      ),
    ],
    [
      t(
        "Stops the funding comparison before the last installment falls due",
        "Dừng so sánh nguồn vốn trước khi đến hạn kỳ trả nợ cuối",
      ),
      t(
        "List repayment obligations that survive the pilot",
        "Liệt kê khoản trả nợ vẫn còn sau đợt thử",
      ),
    ],
    [
      t(
        "Uses 5 billion pre-money as the denominator for the new owner's stake",
        "Dùng 5 tỷ trước đầu tư làm mẫu số tính tỷ lệ sở hữu mới",
      ),
      t(
        "Include the new capital in the post-money denominator under the stated assumptions",
        "Tính cả vốn mới trong mẫu số sau đầu tư theo giả định của bài",
      ),
    ],
    [
      t(
        "Compares reserve only with final-month cash",
        "Chỉ so dự phòng với tiền tháng cuối",
      ),
      t(
        "Find the date of minimum cash before sizing the initial raise",
        "Tìm mốc tiền thấp nhất trước khi tính số vốn phải gọi ngay",
      ),
    ],
    [
      t(
        "Presents a paid onboarding fee as annual recurring sales",
        "Trình bày phí hướng dẫn một lần như doanh thu năm định kỳ",
      ),
      t(
        "Label what was actually paid and check renewal separately",
        "Ghi đúng khoản đã trả và đo riêng gia hạn",
      ),
    ],
    [
      t(
        "Treats a seat on the board as authority to approve every payment",
        "Coi một ghế hội đồng là quyền duyệt mọi khoản chi",
      ),
      t(
        "Map each decision to its vote and consent rules",
        "Đối chiếu từng quyết định với quy tắc biểu quyết và chấp thuận",
      ),
    ],
  ],
});
