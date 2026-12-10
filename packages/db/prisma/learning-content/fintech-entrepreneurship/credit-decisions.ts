import { fintechLesson, source, sources, t } from "./model";

export const capacity = fintechLesson({
  key: "measure-repayment-capacity-before-valuing-collateral",
  title: t(
    "Test repayment capacity before relying on collateral",
    "Kiểm khả năng trả nợ trước khi dựa vào tài sản bảo đảm",
  ),
  concept: t(
    "Repayment capacity is the ability to meet scheduled payments using a plausible source of cash. Repayment history can inform an assessment of willingness, but cannot make new cash available. Collateral is a potential source of recovery if repayment fails; it is not the ordinary source of installment payments. A busy shop can have low repayment capacity if suppliers and payroll absorb most collections.",
    "Khả năng trả nợ là việc có đủ nguồn tiền hợp lý để trả đúng lịch. Lịch sử trả nợ giúp đánh giá mức độ giữ cam kết nhưng không tạo thêm tiền. Tài sản bảo đảm có thể giúp thu hồi nợ nếu người vay không trả được; đó không phải nguồn tiền trả từng kỳ trong điều kiện bình thường. Quầy bán đông khách vẫn có thể khó trả nợ nếu tiền thu gần hết vào tiền hàng và lương.",
  ),
  method: t(
    "Use one period and compare estimated operating cash available for debt service with scheduled principal and interest on existing and proposed debts. In this course, that ratio is called the debt-service coverage ratio (DSCR). State what you deduct in the numerator; definitions can differ. Check timing and stress the inputs. If records leave out obligations, mark the result provisional and request evidence rather than entering zeros.",
    "Chọn cùng một kỳ rồi so dòng tiền hoạt động ước tính có thể dành để trả nợ với tổng gốc và lãi đến hạn của nợ hiện có và khoản vay mới. Trong khóa này, đó là hệ số khả năng trả nợ (DSCR). Nêu rõ đã trừ những khoản nào ở tử số vì từng nơi có thể định nghĩa khác nhau. Kiểm ngày thu chi và thử kịch bản bất lợi. Nếu hồ sơ thiếu thông tin về nghĩa vụ, ghi kết quả là tạm tính và yêu cầu chứng từ thay vì nhập 0.",
  ),
  worked: t(
    "A shop collects 100 million VND per month and pays 76 million in operating costs. It also needs 4 million for essential equipment upkeep. Cash available is 20 million. Existing debt service is 7 million and proposed debt service is 9 million, so DSCR is 20/16 = 1.25. Under a slower month with collections of 94 million and unchanged costs, DSCR is 14/16 = 0.875. A hypothetical policy requires at least 1.10 under this stress. The proposal does not meet it even if there is collateral.",
    "Một quầy thu 100 triệu đồng mỗi tháng, chi 76 triệu để vận hành và cần thêm 4 triệu bảo dưỡng thiết bị thiết yếu. Tiền dành được cho trả nợ là 20 triệu. Nợ cũ phải trả 7 triệu và khoản đề xuất phải trả 9 triệu nên DSCR bằng 20/16 = 1,25. Tháng bán chậm chỉ thu 94 triệu, chi phí giữ nguyên, DSCR còn 14/16 = 0,875. Giả sử chính sách yêu cầu ít nhất 1,10 ở kịch bản bất lợi này. Khoản đề xuất không đạt dù có tài sản bảo đảm.",
  ),
  variation: t(
    "A weekly payment may fall before a weekend of high sales. Even acceptable monthly coverage can hide a week when cash is short. A longer term might lower each payment but can raise total interest, so check the revised schedule and cost rather than treating it as a free improvement.",
    "Một khoản trả theo tuần có thể đến hạn trước cuối tuần bán chạy. Hệ số cả tháng đạt yêu cầu vẫn có thể che mất một tuần thiếu tiền. Kéo dài kỳ hạn có thể giảm số tiền trả mỗi kỳ nhưng làm tăng tổng lãi; cần kiểm lịch và chi phí mới, không mặc định kéo dài là tốt hơn.",
  ),
  practice: [
    t(
      "A merchant collects 70 million VND in the base month and 62 million in the stressed month. Cash operating costs are 44 million and essential upkeep costs 6 million in both. Existing debt service is 5 million and proposed service is 8 million. Calculate DSCR under both assumptions. Does the stress case meet a minimum of 1.10? Name one dated record needed before recommending a change.",
      "Tháng cơ sở quầy thu 70 triệu đồng, tháng bất lợi thu 62 triệu. Cả hai tháng đều chi 44 triệu để vận hành và 6 triệu bảo dưỡng thiết yếu. Nợ hiện có phải trả 5 triệu và khoản đề xuất phải trả 8 triệu. Tính DSCR cho hai tình huống. Kịch bản bất lợi có đạt mức tối thiểu 1,10 không? Nêu một chứng từ có ngày cần xem trước khi đề xuất thay đổi.",
    ),
    t(
      "Cash available is 20 million VND in base and 12 million in stress, against 13 million of debt service. DSCR is 20/13 ≈ 1.54 and 12/13 ≈ 0.92. Stress fails 1.10. Review the dates on the existing repayment schedule alongside dated receipts, for example, before proposing a different schedule. Do not count a possible collateral sale as cash for routine payments.",
      "Tiền dành được cho trả nợ là 20 triệu đồng ở kịch bản cơ sở và 12 triệu ở kịch bản bất lợi, so với 13 triệu phải trả. DSCR là 20/13 ≈ 1,54 và 12/13 ≈ 0,92. Kịch bản bất lợi không đạt 1,10. Ví dụ, hãy so ngày trong lịch trả nợ hiện tại với chứng từ tiền về trước khi đề xuất đổi lịch. Không tính tiền có thể thu khi xử lý tài sản bảo đảm vào tiền trả nợ thường kỳ.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.25 and 10.31: repayment sources and collateral",
    t(
      "Find how the bank guidance separates cash projections from recovery protection. The exercise thresholds are fictional, not supervisory requirements.",
      "Tìm chỗ hướng dẫn dành cho ngân hàng phân biệt dự báo dòng tiền với biện pháp bảo vệ khi thu hồi nợ. Các ngưỡng trong bài là giả định, không phải yêu cầu giám sát.",
    ),
  ),
  check: [
    t(
      "A shop's eligible monthly cash is 15 million VND and total monthly debt service is 16 million. The collateral is valued at twice the loan. What follows about normal repayments under the stated cash estimate?",
      "Tiền có thể dùng trả nợ mỗi tháng của quầy là 15 triệu đồng, tổng phải trả 16 triệu. Tài sản bảo đảm được định giá gấp đôi khoản vay. Theo ước tính trên, điều gì đúng về trả nợ thường kỳ?",
    ),
    t(
      "Cash falls 1 million VND short; collateral does not fill the routine gap.",
      "Thiếu 1 triệu đồng tiền mặt; tài sản bảo đảm không tự bù khoản thiếu thường kỳ.",
    ),
    t(
      "The collateral raises the monthly cash estimate by the loan's entire value.",
      "Tài sản bảo đảm làm ước tính tiền mỗi tháng tăng thêm toàn bộ giá trị khoản vay.",
    ),
    t(
      "High collateral value proves all installments will be made on time.",
      "Tài sản bảo đảm giá trị cao chứng minh mọi kỳ đều trả đúng hạn.",
    ),
  ],
  explanation: t(
    "Compare 15 million available with 16 million due. Value recoverable after default does not change the amount available for the payment in this case.",
    "So 15 triệu có thể dùng với 16 triệu đến hạn. Số có thể thu hồi sau vỡ nợ không làm đổi tiền trả kỳ này trong tình huống trên.",
  ),
  minutes: 21,
});

export const concentration = fintechLesson({
  key: "test-connected-exposures-against-a-pilot-limit",
  title: t(
    "Check portfolio concentration before adding a good loan",
    "Kiểm mức tập trung danh mục trước khi thêm một khoản vay tốt",
  ),
  concept: t(
    "Concentration is the clustering of exposure in borrowers or businesses that depend on the same source of repayment or face the same shock. Many small loans need not mean diversification. A portfolio limit caps the amount or share allocated to a defined borrower group, industry, region or product. Individual loan quality and concentration answer different questions.",
    "Tập trung tín dụng là việc nhiều khoản dư nợ dồn vào khách vay hoặc doanh nghiệp cùng phụ thuộc một nguồn trả nợ hay cùng chịu một cú sốc. Nhiều khoản vay nhỏ chưa chắc đã đa dạng. Giới hạn danh mục đặt trần theo số tiền hoặc tỷ trọng cho một nhóm khách, ngành, địa bàn hay sản phẩm xác định. Chất lượng từng khoản và mức tập trung của cả danh mục là hai vấn đề khác nhau.",
  ),
  method: t(
    "Choose the exposure measure and identify the relevant groups before evaluating a proposal. Add the new exposure to the applicable group and the full portfolio; compare projected group share with the agreed limit. If a shared dependency is unknown, do not treat it as independent by default. Report both amounts and shares, and distinguish a pause on new commitments from work on existing accounts.",
    "Chọn thước đo dư nợ và xác định các nhóm liên quan trước khi xét đề xuất. Cộng khoản mới vào cả nhóm liên quan lẫn tổng danh mục, rồi so tỷ trọng dự kiến với giới hạn. Nếu chưa rõ hai khách có cùng phụ thuộc một nguồn hay không, đừng mặc định họ độc lập. Báo cả số tiền lẫn tỷ trọng; phân biệt việc tạm dừng cam kết mới với việc tiếp tục quản lý khoản đã cấp.",
  ),
  worked: t(
    "A fictional pilot has 500 million VND of outstanding principal. Shops dependent on one ordering platform account for 180 million. The policy allows at most 40% in that group. A new 50 million loan to another shop in the same group gives 230/550 ≈ 41.8%, breaching the limit. Even if cash flows support the loan on its own, the proposed portfolio allocation fails. Do not assume that all stores have independent repayment sources.",
    "Đợt thử giả định có 500 triệu đồng dư nợ gốc. Nhóm quầy phụ thuộc cùng nền tảng đặt món chiếm 180 triệu. Chính sách cho phép nhóm này tối đa 40%. Thêm 50 triệu cho một quầy khác cùng nhóm làm tỷ trọng thành 230/550 ≈ 41,8%, vượt trần. Dù dòng tiền của quầy đủ trả riêng khoản này, phương án phân bổ danh mục vẫn không đạt. Không mặc định các quầy có nguồn trả nợ độc lập.",
  ),
  variation: t(
    "A 40 million VND repayment arrives from a different group before the proposed loan. Even with no increase in the focal group's exposure, its share rises from 180/500 = 36% to 180/460 ≈ 39.1%. Update both amounts before deciding on new commitments; diluting a percentage by adding other loans is not a substitute for their own underwriting.",
    "Một nhóm khác trả 40 triệu đồng trước khi xét khoản mới. Dư nợ nhóm đang theo dõi không đổi nhưng tỷ trọng tăng từ 180/500 = 36% lên 180/460 ≈ 39,1%. Cập nhật cả hai số trước khi cam kết thêm. Cấp khoản khác chỉ để làm tỷ trọng giảm không thay thế việc thẩm định các khoản đó.",
  ),
  practice: [
    t(
      "A pilot has 300 million VND outstanding, including 90 million to shops dependent on the same wholesale contract. The limit is 35%. Compare adding a 30 million loan in that group with a 30 million loan outside it. Compute both resulting shares and explain what information is required to count the second borrower outside the group.",
      "Danh mục thử có 300 triệu đồng dư nợ, trong đó 90 triệu thuộc các quầy phụ thuộc cùng hợp đồng bán buôn. Giới hạn là 35%. So hai phương án: thêm 30 triệu cho một quầy trong nhóm và thêm 30 triệu cho một quầy ngoài nhóm. Tính tỷ trọng sau từng phương án và nêu thông tin cần có để xếp người vay thứ hai ra ngoài nhóm.",
    ),
    t(
      "Inside: 120/330 ≈ 36.4%, which breaches the limit. Outside: 90/330 ≈ 27.3%, which does not. Verify the new borrower's source of receipts and any relationship to the shared contract, not just the store name or address. The borrower still needs a separate credit decision.",
      "Trong nhóm: 120/330 ≈ 36,4%, vượt trần. Ngoài nhóm: 90/330 ≈ 27,3%, không vượt. Kiểm nguồn tiền của người vay mới và quan hệ với hợp đồng chung, không chỉ nhìn tên hoặc địa chỉ quầy. Vẫn phải thẩm định khoản vay đó riêng.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.34–10.38: credit limits",
    t(
      "Identify examples of two exposures that could need to be aggregated. The pilot limit in this lesson is hypothetical.",
      "Tìm ví dụ về hai khoản có thể phải cộng khi xem giới hạn. Trần của đợt thử trong bài là giả định.",
    ),
  ),
  check: [
    t(
      "One group still owes 60 million VND. Another group's repayment lowers total portfolio principal from 200 million to 150 million. What happens to the first group?",
      "Một nhóm vẫn còn nợ 60 triệu đồng. Nhóm khác trả nợ làm tổng dư nợ gốc giảm từ 200 xuống 150 triệu. Nhóm đầu thay đổi thế nào?",
    ),
    t(
      "Its exposure is unchanged but its share increases from 30% to 40%.",
      "Dư nợ không đổi nhưng tỷ trọng tăng từ 30% lên 40%.",
    ),
    t(
      "Its share remains 30% because it did not borrow again.",
      "Tỷ trọng vẫn là 30% vì nhóm không vay thêm.",
    ),
    t(
      "Its exposure decreases to 45 million VND to preserve the old share.",
      "Dư nợ giảm còn 45 triệu đồng để giữ nguyên tỷ trọng.",
    ),
  ],
  explanation: t(
    "The numerator is still 60 million. The denominator is now 150 million, so the same group accounts for a larger share.",
    "Tử số vẫn là 60 triệu đồng. Mẫu số còn 150 triệu nên nhóm đó chiếm tỷ trọng cao hơn.",
  ),
  minutes: 20,
});
