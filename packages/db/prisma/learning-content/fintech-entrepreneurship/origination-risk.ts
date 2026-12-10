import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const recovery = [
  "§§10.25 and 10.31–10.33",
  t(
    "Distinguish repayment capacity from mitigation and recovery.",
    "Phân biệt khả năng trả nợ với biện pháp giảm tổn thất và thu hồi.",
  ),
] as const;
const limits = [
  "§§10.34–10.38",
  t(
    "Trace why multiple commitments to one connected group must be measured on a comparable basis.",
    "Xem vì sao phải quy các cam kết với cùng nhóm liên quan về cách đo nhất quán.",
  ),
] as const;
export const originationRisk = [
  lesson(
    "value-net-recovery-not-the-collateral-price",
    t(
      "Collateral value versus net recoverable cash",
      "Giá tài sản bảo đảm và tiền thực có thể thu hồi",
    ),
    [
      t(
        "Collateral is an asset pledged to support a claim if repayment fails. Its market valuation measures an estimate under observed market conditions; recovery estimates the amount a lender could actually collect after senior claims, selling costs and delays.",
        "Tài sản bảo đảm hỗ trợ quyền đòi nợ nếu khách không trả. Giá thị trường là ước tính trong điều kiện mua bán hiện tại; tiền thu hồi là phần bên cho vay thực sự có thể nhận sau khi trừ quyền ưu tiên, chi phí bán và xét độ trễ.",
      ),
      t(
        "Start from a stressed sale amount, subtract realization costs and any prior claim from the proceeds, then cap the recovery at this lender's claim. Discount material delays if the exercise calls for present value. Keep regular repayment capacity and recovery in separate rows.",
        "Bắt đầu bằng giá bán trong kịch bản bất lợi, trừ chi phí xử lý và các khoản được trả trước, rồi giới hạn số thu hồi bằng quyền đòi của bên cho vay. Nếu đề yêu cầu giá trị hiện tại, chiết khấu khoản thu về muộn. Ghi khả năng trả đúng kỳ và số thu hồi ở hai dòng riêng.",
      ),
      t(
        "A valuation does not verify ownership, priority, or enforceability. Until those are checked by the designated team, do not assert that proceeds are available. Fictional exercise priorities are not legal advice.",
        "Định giá không xác minh quyền sở hữu, thứ tự ưu tiên hay khả năng thực thi. Chưa được kết luận sẽ thu được tiền nếu bộ phận có trách nhiệm chưa xác minh. Thứ tự trong tình huống giả định không phải tư vấn pháp lý.",
      ),
    ],
    [
      t(
        "An asset valued at 30 million VND is expected to sell for 22 million in a stress case. After costs of 2 million and a prior claim of 8 million, the pool for this lender is 12 million. A debt of 14 million leaves a 2 million shortfall before discounting.",
        "Tài sản định giá 30 triệu đồng; trong kịch bản bất lợi dự kiến bán được 22 triệu. Trừ 2 triệu chi phí và 8 triệu phải trả trước, còn 12 triệu cho bên cho vay đang xét. Nợ 14 triệu nên còn thiếu 2 triệu trước chiết khấu.",
      ),
      t(
        "If the lender is owed only 10 million under the assumed ranking, recovery on its own claim cannot exceed 10 million.",
        "Nếu theo thứ tự giả định bên cho vay chỉ có quyền đòi 10 triệu, số thu hồi cho khoản nợ đó không vượt 10 triệu.",
      ),
    ],
    [
      t(
        "Sale cash is 18 million, costs are 3 million, senior claims are 6 million and this lender is owed 11 million. Compute the amount available and the uncovered balance, ignoring discounting.",
        "Tiền bán 18 triệu, chi phí 3 triệu, nghĩa vụ ưu tiên 6 triệu và khoản nợ đang xét 11 triệu. Tính số có thể dùng trả khoản này và phần thiếu, bỏ qua chiết khấu.",
      ),
      t(
        "Available: 18 − 3 − 6 = 9 million. The uncovered balance is 11 − 9 = 2 million.",
        "Có thể thu 18 − 3 − 6 = 9 triệu. Phần chưa thu được là 11 − 9 = 2 triệu.",
      ),
    ],
    [
      t(
        "Which is needed to claim that a lender can receive proceeds ahead of another claimant?",
        "Cần xác minh điều gì để nói bên cho vay được nhận tiền trước bên có quyền đòi khác?",
      ),
      t(
        "Its priority on the same asset.",
        "Thứ tự ưu tiên đối với cùng tài sản.",
      ),
      t(
        "The applicant's description of the asset color.",
        "Màu tài sản theo lời người vay.",
      ),
      t(
        "Only the document showing its purchase price.",
        "Chỉ chứng từ ghi giá mua tài sản.",
      ),
    ],
    t(
      "Price describes value, not who collects that value first.",
      "Giá cho biết giá trị, không cho biết bên nào được nhận trước.",
    ),
    recovery,
  ),
  lesson(
    "test-guarantee-strength-under-the-same-shock",
    t(
      "Guarantees and common repayment dependencies",
      "Bảo lãnh và phụ thuộc vào cùng nguồn trả nợ",
    ),
    [
      t(
        "A guarantee is a contingent obligation of a third party. Its face amount is a maximum under its stated terms, not guaranteed cash. Effective protection depends on the guarantor's net resources when the borrower fails, which can be much less than the amount named.",
        "Bảo lãnh là nghĩa vụ có điều kiện của bên thứ ba. Con số ghi trong bảo lãnh là mức tối đa theo điều khoản, không phải tiền chắc chắn thu được. Mức bảo vệ thực tế tùy nguồn lực ròng của bên bảo lãnh lúc người vay không trả được, có thể thấp hơn nhiều.",
      ),
      t(
        "Build a borrower stress scenario and run it through the guarantor's cash, commitments and recoverable assets. Check whether both rely on one site, platform, buyer, or household. Apply first recoveries, then estimate only the residual that the guarantee could cover. Do not count one asset as two cash sources.",
        "Lập kịch bản bất lợi cho người vay rồi xét kịch bản đó ảnh hưởng thế nào tới tiền, nghĩa vụ và tài sản thu hồi được của bên bảo lãnh. Kiểm tra họ có cùng phụ thuộc vào một địa điểm, nền tảng, người mua hoặc hộ gia đình không. Tính nguồn thu hồi trước, sau đó chỉ xét bảo lãnh trên phần còn thiếu. Không coi một tài sản là hai nguồn tiền.",
      ),
      t(
        "A relative or a separate entity can still share the same risk. An independent source also needs evidence and appropriate review; independence alone does not establish enforceability.",
        "Người thân hoặc pháp nhân khác vẫn có thể chung rủi ro. Nguồn độc lập cũng cần chứng từ và được rà soát đúng thẩm quyền; độc lập chưa chứng minh có thể thực thi bảo lãnh.",
      ),
    ],
    [
      t(
        "A 9 million VND residual claim has a guarantee capped at 6 million. The guarantor has 7 million uncommitted in normal conditions but only 2 million if the marketplace used by both businesses closes. In that scenario the cash coverage is at most 2 million without other evidence.",
        "Khoản nợ chưa thu là 9 triệu đồng, bảo lãnh tối đa 6 triệu. Bên bảo lãnh có 7 triệu chưa cam kết trong điều kiện bình thường, nhưng chỉ còn 2 triệu nếu sàn chung của hai bên đóng cửa. Kịch bản đó chỉ có căn cứ cho tối đa 2 triệu nếu không có thêm chứng từ.",
      ),
      t(
        "A signed promise and funds held independent of the marketplace address different uncertainties; verify both rather than treating either as conclusive.",
        "Cam kết đã ký và khoản tiền không phụ thuộc vào sàn xử lý hai loại bất định khác nhau; cần xác minh cả hai, không coi một yếu tố là đủ.",
      ),
    ],
    [
      t(
        "Residual claim is 8 million VND. A 5 million guarantee has 3 million demonstrably available in the same stress case. How much can enter this hypothetical stress recovery at most, and how much remains exposed?",
        "Nợ còn 8 triệu đồng. Bảo lãnh 5 triệu, nhưng chỉ chứng minh dùng được 3 triệu trong cùng kịch bản bất lợi. Được tính tối đa bao nhiêu vào thu hồi giả định, và còn bao nhiêu chưa được bù?",
      ),
      t(
        "At most min(8, 5, 3) = 3 million. At least 5 million remains exposed in the assumed scenario.",
        "Tối đa min(8, 5, 3) = 3 triệu. Theo kịch bản còn ít nhất 5 triệu chưa được bù.",
      ),
    ],
    [
      t(
        "What makes an otherwise separate guarantor a common-risk source?",
        "Điều gì khiến bên bảo lãnh riêng vẫn chịu rủi ro chung?",
      ),
      t(
        "The same adverse event reduces both parties' repayment cash.",
        "Cùng một biến cố làm tiền trả nợ của cả hai bên giảm.",
      ),
      t("The firms have different names.", "Hai bên có tên khác nhau."),
      t(
        "The guarantee has a written face amount.",
        "Bảo lãnh có ghi số tiền bằng văn bản.",
      ),
    ],
    t(
      "The stress channel, not the name or document, determines whether the resources can fail together.",
      "Điều quyết định là biến cố ảnh hưởng cả hai nguồn, không phải tên hay hình thức chứng từ.",
    ),
    recovery,
  ),
  lesson(
    "convert-a-line-into-a-committed-exposure-check",
    t(
      "Credit lines, drawings, and unused commitments",
      "Hạn mức tín dụng, số đã rút và cam kết chưa sử dụng",
    ),
    [
      t(
        "A draw is money borrowed under a line; an undrawn commitment is the remaining amount a borrower may access subject to the agreement. Current principal is a balance now. A committed exposure limit can include both funded principal and available undrawn commitments.",
        "Số đã rút là số tiền đã vay theo hạn mức; cam kết chưa sử dụng là phần người vay còn có thể rút theo thỏa thuận. Dư gốc hiện tại là số đo tại thời điểm xét. Giới hạn theo cam kết có thể tính cả gốc đã giải ngân và phần còn được rút.",
      ),
      t(
        "Check whether the policy uses a current principal, full commitment, or other explicitly weighted measure. Sum only nonoverlapping components. If an existing line is drawn before a new decision but its limit is unchanged, drawing may change the split without changing the total committed amount.",
        "Xem chính sách lấy gốc hiện tại, toàn bộ cam kết hay một cách tính có trọng số đã quy định. Chỉ cộng các thành phần không trùng. Nếu khách rút thêm từ hạn mức cũ trước khi xét khoản mới mà trần hạn mức giữ nguyên, cơ cấu đổi nhưng tổng cam kết có thể không đổi.",
      ),
      t(
        "A closed or expired limit is different from an available one. Verify status at the decision time. This classroom committed-exposure measure is not a prescribed regulatory conversion.",
        "Hạn mức đã đóng hoặc hết hiệu lực khác hạn mức còn dùng được. Xác minh trạng thái đúng lúc ra quyết định. Cách tính cam kết trong bài không phải hệ số chuyển đổi do cơ quan quản lý quy định.",
      ),
    ],
    [
      t(
        "Under a 14 million VND active line with 6 million drawn and 8 million still available, full commitment is 14 million. Drawing another 3 million makes drawn 9 and available 5; committed exposure is still 14.",
        "Hạn mức đang hiệu lực là 14 triệu đồng, đã rút 6 và còn 8. Tổng cam kết là 14 triệu. Rút thêm 3 làm số đã rút lên 9, còn khả dụng 5; tổng vẫn 14.",
      ),
      t(
        "An additional 3 million approved as a separate commitment would instead raise total to 17 million.",
        "Nếu 3 triệu được duyệt riêng, không nằm trong hạn mức cũ, tổng cam kết tăng lên 17 triệu.",
      ),
    ],
    [
      t(
        "An active line has 5 million drawn and 7 million still available. A fresh commitment of 4 million has not been approved. The cap is 15 million on full committed exposure. Will the proposed approval fit, and by how much?",
        "Hạn mức đang hiệu lực có 5 triệu đã rút và 7 triệu còn dùng được. Hồ sơ mới xin thêm cam kết riêng 4 triệu chưa duyệt. Trần tính theo toàn bộ cam kết là 15 triệu. Nếu duyệt có nằm trong trần không, chênh bao nhiêu?",
      ),
      t(
        "Committed exposure would be 5 + 7 + 4 = 16 million, exceeding the cap by 1 million.",
        "Nếu duyệt, cam kết là 5 + 7 + 4 = 16 triệu, vượt trần 1 triệu.",
      ),
    ],
    [
      t(
        "What is the committed total when a loan balance of 4 million is already part of a fully available 10 million line limit?",
        "Nếu 4 triệu đã rút nằm trong hạn mức còn hiệu lực 10 triệu (còn rút được 6), tổng cam kết là bao nhiêu?",
      ),
      t("10 million, not 14.", "10 triệu, không phải 14."),
      t("14 million.", "14 triệu."),
      t("4 million.", "4 triệu."),
    ],
    t(
      "Add the outstanding amount to the undrawn portion, not to the full limit that already includes it.",
      "Cộng số đã rút với phần chưa rút, không cộng thêm hạn mức đã bao gồm số đã rút.",
    ),
    limits,
  ),
  lesson(
    "connect-borrowers-by-evidence-not-by-name",
    t(
      "Borrower links, shared cash, and group limits",
      "Quan hệ giữa người vay, nguồn tiền chung và giới hạn nhóm",
    ),
    [
      t(
        "A connected group consists of exposures related through a defined ownership, control, or economic dependency rule. A group limit restricts total exposure across qualifying parties even when each party separately fits its individual limit.",
        "Nhóm liên quan gồm các khoản có liên hệ theo quy tắc xác định, như sở hữu, quyền kiểm soát hoặc phụ thuộc kinh tế. Trần của nhóm giới hạn tổng số đã cam kết với các bên đủ tiêu chí, dù từng bên vẫn dưới trần riêng.",
      ),
      t(
        "Use verified ownership, a common repayment source, or other relationships specified by policy. Record the exact reason for linking and the date checked. Aggregate each obligation once. For a proposed loan, compare post-decision exposure against both the borrower cap and group cap.",
        "Dùng chứng từ sở hữu, bằng chứng nguồn trả chung hoặc loại liên hệ khác đã ghi trong chính sách. Lưu rõ lý do ghép và ngày kiểm tra. Mỗi nghĩa vụ chỉ tính một lần. Khi xét khoản vay mới, so tổng sau quyết định với cả trần riêng lẫn trần nhóm.",
      ),
      t(
        "Similar names or an address alone may be a lead, not a resolved match. If policy needs a verified relationship and records conflict, refer the exception instead of assuming unrelated parties or declaring all nearby firms connected.",
        "Tên giống nhau hoặc cùng địa chỉ có thể là dấu hiệu cần kiểm, chưa phải kết quả ghép. Nếu phải xác minh quan hệ mà hồ sơ mâu thuẫn, chuyển rà soát; không mặc định các bên độc lập hay gộp mọi cơ sở ở gần nhau.",
      ),
    ],
    [
      t(
        "Two stalls are confirmed to repay from a single owner's restricted operating account. Existing commitments are 13 and 7 million VND. Add a 6 million proposal to the second stall. If its individual cap is 15 and the group cap is 25, its own 13 passes but group 26 fails.",
        "Hai quầy được xác minh dùng chung tài khoản hoạt động do một chủ kiểm soát để trả nợ. Cam kết hiện có là 13 và 7 triệu đồng. Quầy thứ hai xin thêm 6 triệu. Trần riêng 15 và trần nhóm 25: riêng quầy thứ hai là 13 nên đạt, nhưng tổng 26 của nhóm không đạt.",
      ),
      t(
        "If a corrected document shows the proposed commitment replaces an existing commitment, verify release of the old obligation before subtracting it.",
        "Nếu chứng từ sửa cho thấy cam kết mới thay cam kết đã có, xác minh nghĩa vụ cũ được giải phóng rồi mới trừ.",
      ),
    ],
    [
      t(
        "Group commitments are 16 and 9 million VND. The second borrower requests another 5 million. Its individual cap is 18 and the group cap is 29. State both totals and the binding cap.",
        "Cam kết nhóm là 16 và 9 triệu đồng. Người vay thứ hai xin thêm 5 triệu. Trần riêng là 18, trần nhóm 29. Nêu hai tổng và trần chặn hồ sơ.",
      ),
      t(
        "Individual: 9 + 5 = 14, within 18. Group: 16 + 9 + 5 = 30, above 29. The group cap blocks the proposed amount.",
        "Riêng: 9 + 5 = 14, không vượt 18. Nhóm: 16 + 9 + 5 = 30, vượt 29. Trần nhóm chặn số đề nghị.",
      ),
    ],
    [
      t(
        "Which record supports an economic connection under a common-repayment-source rule?",
        "Theo quy tắc nguồn trả chung, chứng từ nào làm căn cứ cho quan hệ kinh tế?",
      ),
      t(
        "Bank evidence that both schedules are paid from the same operating cash pool.",
        "Chứng từ ngân hàng cho thấy cả hai lịch được trả từ cùng nguồn tiền hoạt động.",
      ),
      t(
        "The stalls use the same font on their menus.",
        "Hai quầy dùng cùng kiểu chữ trên thực đơn.",
      ),
      t(
        "The shops have the same street number on different streets.",
        "Hai cửa hàng trùng số nhà nhưng khác đường.",
      ),
    ],
    t(
      "A shared repayment pool directly relates to the rule; superficial similarity does not.",
      "Nguồn tiền trả chung liên quan trực tiếp đến quy tắc; giống nhau về hình thức thì không.",
    ),
    limits,
  ),
];
