import type { ExamPair } from "./exam-cases";

type Cards = readonly ExamPair[];

export const observations: readonly Cards[] = [
  [
    [
      "A backer receives one finished tool and no share or repayment",
      "Người góp nhận một dụng cụ, không có cổ phần hay khoản hoàn vốn",
      "Reward claim",
      "Quyền nhận phần thưởng",
    ],
    [
      "The organizer can keep receipts below the advertised goal",
      "Bên tổ chức được giữ tiền dù chưa đủ mục tiêu",
      "Flexible funding contract",
      "Điều khoản cho phép giữ tiền khi chưa đủ mục tiêu",
    ],
    [
      "Only settled contributions count against a required minimum",
      "Chỉ tiền góp đã thanh toán được tính vào mức tối thiểu",
      "Funding trigger based on actual collection",
      "Điều kiện gọi vốn dựa vào tiền thực thu",
    ],
    [
      "Workshop must pay the supplier three days before any payout",
      "Xưởng phải trả bên cung cấp trước ngày nhận tiền ba ngày",
      "Working capital gap",
      "Thiếu vốn lưu động đúng thời điểm",
    ],
    [
      "Funding clears the target but delivery costs rise afterward",
      "Gọi đủ vốn nhưng chi phí giao hàng tăng sau đó",
      "Delivery risk remains after funding",
      "Đạt mục tiêu không loại được rủi ro giao hàng",
    ],
  ],
  [
    [
      "A compatible request is paired with an available slot",
      "Yêu cầu phù hợp được ghép với một suất còn trống",
      "A match before any payment",
      "Đã ghép, chưa nói gì về thanh toán",
    ],
    [
      "A charge has cleared, with no completed payout",
      "Đã thanh toán thành công, chưa chuyển tiền xong",
      "Settled but not disbursed",
      "Thực thu nhưng chưa chuyển cho bên nhận",
    ],
    [
      "More workshops make the site more useful to backers",
      "Thêm xưởng giúp trang hữu ích hơn với người góp",
      "Positive cross-side effect",
      "Tác động chéo phía tích cực",
    ],
    [
      "Workshops compete with each other for the same few backers",
      "Các xưởng cạnh tranh cùng một nhóm người góp ít ỏi",
      "Negative same-side effect for workshops",
      "Tác động cùng phía tiêu cực với các xưởng",
    ],
    [
      "Residents submit mockups without sending money",
      "Người dân nộp mẫu phác thảo mà không gửi tiền",
      "An open call for contributions of work",
      "Lời mời cộng đồng đóng góp công sức",
    ],
  ],
  [
    [
      "Principal is 55 million; 2 million is retained on disbursement",
      "Gốc 55 triệu; giữ lại 2 triệu lúc giải ngân",
      "Borrower can initially spend 53 million",
      "Ban đầu bên vay dùng được 53 triệu",
    ],
    [
      "A bank holds the loan while Foundry sends collection notices",
      "Ngân hàng giữ khoản vay còn Foundry gửi thông báo thu nợ",
      "The claims holder differs from the servicer",
      "Bên nắm khoản vay khác đơn vị quản lý thu nợ",
    ],
    [
      "Several unrelated firms draw most sales from the same customer",
      "Nhiều doanh nghiệp không liên quan cùng bán chủ yếu cho một khách hàng",
      "Existing loans share indirect exposure",
      "Các khoản vay có chung nguồn rủi ro gián tiếp",
    ],
    [
      "A loan is listed for resale, but nobody has bought it",
      "Khoản vay được chào bán nhưng chưa có người mua",
      "No realized resale cash",
      "Chưa thu được tiền bán lại",
    ],
    [
      "A new issue doubles outstanding shares but the investor's count is unchanged",
      "Phát hành mới làm tổng cổ phần gấp đôi, số nhà đầu tư giữ không đổi",
      "The old stake percentage is halved",
      "Tỷ lệ sở hữu cũ giảm một nửa",
    ],
  ],
  [
    [
      "A translated help page announces a service charge",
      "Trang trợ giúp đã dịch công bố khoản phí dịch vụ",
      "Platform policy, not a verified public legal duty",
      "Quy chế nền tảng, chưa chứng minh nghĩa vụ pháp luật",
    ],
    [
      "The reviewer will share profits with the recipient",
      "Người duyệt được chia lợi nhuận với bên nhận",
      "A financial conflict",
      "Xung đột lợi ích tài chính",
    ],
    [
      "The organizer shows a printed shipping label but no carrier scan",
      "Bên tổ chức có nhãn gửi in sẵn nhưng chưa có xác nhận từ hãng vận chuyển",
      "Not evidence of delivery to the backer",
      "Chưa có chứng cứ đã giao cho người góp",
    ],
    [
      "A documented outgoing payment is pending at the provider but posted in the ledger",
      "Khoản chuyển có chứng từ còn chờ ở bên thanh toán nhưng đã ghi trên sổ",
      "A timing difference needing later reconciliation",
      "Chênh lệch thời điểm cần đối chiếu ở kỳ sau",
    ],
    [
      "A published report calls the loan coupon a realized return",
      "Báo cáo đã phát hành gọi lãi suất hợp đồng là tỷ suất thực tế",
      "Two distinct measures were conflated",
      "Đã gộp nhầm hai chỉ tiêu khác nhau",
    ],
  ],
  [
    [
      "More money moves but fewer eligible campaigns fund per hundred launched",
      "Tiền thu tăng nhưng trên mỗi trăm chiến dịch đủ điều kiện có ít chiến dịch đạt hơn",
      "Higher volume with a lower funding rate",
      "Quy mô tiền tăng nhưng tỷ lệ đạt giảm",
    ],
    [
      "A social source is missing for some campaigns",
      "Một số chiến dịch không có dữ liệu từ mạng xã hội",
      "Incomplete coverage, not verified zero attention",
      "Độ bao phủ chưa đủ, không xác nhận có 0 lượt quan tâm",
    ],
    [
      "A settled contribution creates a connection already observed for the same pair",
      "Khoản góp đã thanh toán nối lại đúng cặp đã từng quan sát",
      "Higher weight, same unique edge count",
      "Tiền trên liên kết tăng, số liên kết riêng không đổi",
    ],
    [
      "A model uses future repayment outcomes as predictors",
      "Mô hình dùng kết quả trả nợ về sau để dự báo",
      "Leakage across the decision cutoff",
      "Rò rỉ thông tin qua mốc ra quyết định",
    ],
    [
      "Both regions moved similarly before a local pilot",
      "Hai khu thay đổi gần giống nhau trước đợt thử",
      "Supporting pre-period evidence, not proof of causality",
      "Bằng chứng về kỳ trước, không chứng minh nhân quả",
    ],
  ],
];

export const remedies: Record<number, Cards> = {
  2: [
    [
      "A high promised rate accompanies low recoveries",
      "Lãi cam kết cao nhưng thu hồi thấp",
      "Weight two net cash outcomes; do not rely on the promised coupon",
      "Tính tiền thu ròng theo trọng số hai kịch bản, không chỉ nhìn lãi cam kết",
    ],
    [
      "Only two loans share a customer but hold most of the invested cash",
      "Chỉ hai khoản vay chung khách hàng nhưng chiếm phần lớn vốn",
      "Measure exposure by invested principal",
      "Đo mức tập trung theo vốn gốc đã đầu tư",
    ],
    [
      "A payment is due Monday and expected funding arrives Tuesday",
      "Phải trả thứ Hai nhưng dự kiến nhận tiền thứ Ba",
      "Check a bridge with dates before recommending the arrangement",
      "Kiểm tra phương án bù thiếu theo từng ngày trước khi đề xuất",
    ],
    [
      "A platform displays equal investor shares and unequal principal amounts",
      "Nền tảng hiển thị số phần góp bằng nhau dù vốn gốc khác nhau",
      "Verify contractual loss allocations rather than counting investors",
      "Kiểm tra điều khoản chia lỗ thay vì đếm số nhà đầu tư",
    ],
    [
      "A workshop uses company valuation as evidence it can pay a bill now",
      "Xưởng lấy định giá doanh nghiệp làm bằng chứng có thể trả hóa đơn ngay",
      "Check current usable cash against the due date",
      "So tiền dùng được hiện tại với hạn thanh toán",
    ],
  ],
  3: [
    [
      "The old provider totals agree but two campaign credits moved in opposite directions",
      "Tổng bên thanh toán khớp nhưng số ghi cho hai chiến dịch lệch ngược chiều",
      "Reconcile each assignment to the original provider references",
      "Đối chiếu số gán từng chiến dịch theo mã giao dịch gốc",
    ],
    [
      "The supplier's owner now controls the approval",
      "Chủ nhà cung cấp nay nắm quyền duyệt",
      "Reassign and document who made the independent decision",
      "Đổi người duyệt và ghi ai ra quyết định độc lập",
    ],
    [
      "Two support messages refer to the exact same order and refund",
      "Hai tin nhắn cùng nói về đúng một đơn và một khoản hoàn",
      "Use one case and verify the original payment reference",
      "Gộp vào một hồ sơ rồi kiểm tra mã thanh toán gốc",
    ],
    [
      "A seller and buyer are in different jurisdictions",
      "Bên bán và bên mua ở hai khu vực pháp lý khác nhau",
      "Verify roles, the offer dates and official provisions before reporting an obligation",
      "Kiểm tra vai trò, ngày chào mời và văn bản chính thức trước khi báo nghĩa vụ",
    ],
    [
      "A recovery arrives one month after a closed-cohort report",
      "Khoản thu hồi về sau ngày chốt báo cáo một tháng",
      "Add a later cumulative view without backdating the cash",
      "Báo lũy kế ở ngày sau, không ghi lùi ngày nhận tiền",
    ],
  ],
  4: [
    [
      "The final test has five eligible cases for four contact places",
      "Nhóm kiểm tra có năm hồ sơ đạt ngưỡng nhưng chỉ liên hệ được bốn",
      "Apply the precommitted ranking and keep the two counts separate",
      "Dùng thứ tự đã chốt, ghi riêng số đạt và số được chọn",
    ],
    [
      "Missing outcomes could reverse the observed channel ranking",
      "Kết quả thiếu có thể làm đảo thứ hạng hai nguồn hồ sơ",
      "Report bounds with both compatible rankings",
      "Báo khoảng giới hạn và cả hai thứ hạng có thể xảy ra",
    ],
    [
      "A promotion goes live only in the rollout region on the same day",
      "Khuyến mãi bắt đầu cùng ngày và chỉ ở khu triển khai",
      "Investigate the coincident shock before drawing a causal conclusion",
      "Kiểm tra sự kiện xảy ra cùng lúc trước khi kết luận nhân quả",
    ],
    [
      "An export repeats a confirmed contribution with the same transaction key",
      "Tệp xuất lặp khoản góp đã xác nhận với cùng mã giao dịch",
      "Remove the duplicate before totaling edge weights",
      "Bỏ bản ghi trùng trước khi cộng tiền trên liên kết",
    ],
    [
      "An alternative-data feed goes dark early for new organizers",
      "Nguồn dữ liệu khác ngừng thu sớm với bên mới tổ chức",
      "Audit time coverage by organizer group before comparing signal performance",
      "Kiểm tra độ bao phủ theo thời gian và theo nhóm trước khi so chất lượng tín hiệu",
    ],
  ],
};

const stageAnchors: Record<"MIDTERM" | "FINAL", ExamPair> = {
  MIDTERM: [
    "A participant checks the operational dashboard before the stated cutoff",
    "Người tham gia xem bảng vận hành trước thời điểm chốt đã nêu",
    "An interim observation, not a final outcome",
    "Quan sát giữa kỳ, chưa phải kết quả cuối",
  ],
  FINAL: [
    "The team freezes a version after all required checks are complete",
    "Nhóm chốt một bản sau khi hoàn tất mọi bước kiểm tra yêu cầu",
    "An auditable recorded state, not proof of what caused the outcome",
    "Trạng thái đã lưu, không chứng minh nguyên nhân của kết quả",
  ],
};

export function examMatches(cards: Cards, stage: "MIDTERM" | "FINAL") {
  return [stageAnchors[stage], ...cards].map(
    ([en, vi, result, resultVi]) =>
      [
        [en, vi],
        [result, resultVi],
      ] as const,
  );
}
