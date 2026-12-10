import { baIntroduction, baLesson, reading, t } from "./model";
import { feasibilityForecasts } from "./feasibility-forecasts";
import { feasibilityAppraisal } from "./feasibility-appraisal";
import { feasibilityUncertainty } from "./feasibility-uncertainty";
import { feasibilityDecision } from "./feasibility-decision";
import { feasibilityCash } from "./feasibility-cash";
import { feasibilityForecastRisk } from "./feasibility-forecast-risk";
import { feasibilityTradeoffs } from "./feasibility-tradeoffs";

export const businessFeasibility = {
  key: "feasibility",
  title: t(
    "Feasibility, risk and quantitative reasoning",
    "Tính khả thi, rủi ro và phân tích định lượng",
  ),
  lessons: [
    baIntroduction(
      t(
        "Should River Campus fund the proposed change?",
        "Cơ sở River có nên cấp kinh phí đổi quy trình?",
      ),
      [
        t(
          "Screen business, technical and financial feasibility before ranking options.",
          "Kiểm tính khả thi về nghiệp vụ, kỹ thuật và tài chính trước khi xếp phương án.",
        ),
        t(
          "Separate real cash flows, noncash staff capacity and assumptions.",
          "Tách dòng tiền thực, công suất làm việc và giả định.",
        ),
        t(
          "Compare alternatives with a consistent baseline and time horizon.",
          "So các phương án với cùng mốc hiện trạng và kỳ tính.",
        ),
        t(
          "Model weekly demand with a baseline forecast, and use forecast error to discuss uncertainty.",
          "Dự báo lượng hồ sơ theo tuần bằng cách đơn giản rồi dùng sai số để bàn về mức bất định.",
        ),
        t(
          "Check interim funding and downside limits before recommending a full commitment.",
          "Kiểm tiền cần trước hạn và mức lỗ cho phép rồi mới đề xuất chi toàn bộ.",
        ),
      ],
      t(
        "River Campus can try reassignment of duty shifts, revise the existing record system, or buy a new tool. Each would affect timeliness, evidence retention, cash and staffing differently. The proposals use different measurement periods and omit some operating costs.",
        "Cơ sở River có thể đổi lịch trực, sửa hệ thống ghi nhận đang dùng hoặc mua công cụ mới. Mỗi cách ảnh hưởng khác nhau đến đúng hạn, lưu bằng chứng, chi tiền và nhân lực. Các đề xuất dùng kỳ đo khác nhau và bỏ sót vài khoản vận hành.",
      ),
      t(
        "Write a recommendation that names the reference option, screens disallowed options, shows how you reached the remaining ranking and states what evidence would change the decision.",
        "Viết đề xuất có phương án làm mốc, loại phương án không đủ điều kiện, giải thích cách xếp phần còn lại và nêu bằng chứng nào sẽ khiến em đổi quyết định.",
      ),
    ),
    baLesson({
      key: "screen-three-kinds-of-feasibility",
      title: t(
        "Separate business, technical and financial feasibility",
        "Phân biệt khả thi về nghiệp vụ, kỹ thuật và tài chính",
      ),
      minutes: 27,
      concept: t(
        "Business feasibility asks whether the organisation can operate the proposed change and meet required outcomes. Technical feasibility asks whether the required functions and interfaces can work in the actual environment. Financial feasibility asks whether the organisation can fund the costs when they fall due and justify them over a stated period. A working prototype does not establish the other two.",
        "Khả thi về nghiệp vụ hỏi đơn vị có vận hành được phương án và đáp ứng yêu cầu không. Khả thi kỹ thuật hỏi chức năng và kết nối có chạy được trong môi trường thật không. Khả thi tài chính hỏi đơn vị có tiền trả lúc đến hạn và phương án có đáng chi trong kỳ xét không. Mẫu chạy được chưa chứng minh hai mặt còn lại.",
      ),
      method: t(
        "Define mandatory conditions before scoring. In each view record a condition, what you know, and how to resolve what's unknown. A failed mandatory condition makes that option ineligible as proposed; an unresolved condition calls for verification, not a low score disguised as a pass. Keep the current service as a reference even if it also needs correction.",
        "Nêu điều kiện bắt buộc trước khi chấm điểm. Mỗi mặt ghi điều cần đáp ứng, bằng chứng đã có và cách làm rõ điều chưa biết. Không đạt một điều bắt buộc thì phương án hiện tại không đủ điều kiện; chưa biết thì đi xác minh chứ không chấm điểm thấp rồi cho qua. Vẫn giữ cách đang làm để so, kể cả khi nó cũng có chỗ phải sửa.",
      ),
      reading: reading(
        "BCS Foundation syllabus, §9.2: Assessing feasibility",
        "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=26",
        t(
          "Use with Paul et al., ch. 9, Assessing feasibility. Classify each decision condition in the example.",
          "Đọc cùng mục Assessing feasibility, chương 9 của Paul và cộng sự. Xếp loại từng điều kiện quyết định trong ví dụ.",
        ),
      ),
      worked: t(
        "| View | Required condition | Current evidence |\n| --- | --- | --- |\n| Business | A trained person can cover the evening shift | No replacement yet assigned |\n| Technical | Individual approvals can be reconstructed from the export | Vendor demo shows only daily totals |\n| Financial | Initial spending is at most 120 million VND | Quote requests 135 million VND upfront |\n\nThe 135 exceeds 120 by 15 million; the option is not fundable as proposed. Even if the quote drops, test an export using sample approvals and confirm an owner for the evening shift. A lower price alone cannot establish feasibility.",
        "| Mặt đánh giá | Điều bắt buộc | Bằng chứng hiện có |\n| --- | --- | --- |\n| Nghiệp vụ | Ca tối có người được tập thay thế | Chưa phân người thay |\n| Kỹ thuật | Có thể truy từng lượt duyệt từ tệp xuất | Bản trình diễn chỉ cho xem tổng ngày |\n| Tài chính | Chi ban đầu không quá 120 triệu đồng | Báo giá cần trả trước 135 triệu |\n\nMức 135 vượt trần 120 là 15 triệu; không đủ kinh phí theo đề xuất này. Dù báo giá giảm, vẫn phải thử xuất vài lượt duyệt mẫu và xác nhận ai phụ trách ca tối. Giá thấp hơn chưa đủ chứng minh khả thi.",
      ),
      variation: t(
        "An approved monthly budget is not necessarily available to fund a one-time upfront payment. Ask for the disbursement dates and funding authority, not only the annual total.",
        "Ngân sách được duyệt theo tháng chưa chắc dùng được để trả một khoản lớn ngay đầu kỳ. Hỏi lịch giải ngân và người có quyền duyệt chi, không chỉ hỏi tổng cả năm.",
      ),
      practice: [
        t(
          "A system fits the spending limit and the operator roster is signed. Historical approval records cannot be exported in the required format. What is the remaining gate and a sensible test?",
          "Hệ thống không vượt trần chi và lịch người vận hành đã ký. Chưa xuất được dữ liệu duyệt cũ theo dạng bắt buộc. Còn điều kiện gì và nên thử thế nào?",
        ),
        t(
          "The technical evidence gate remains. Have the team export known sample records, trace approvals to claim IDs and compare the result against the required format before recommending adoption.",
          "Còn điều kiện kỹ thuật. Cho nhóm thử xuất hồ sơ mẫu đã biết, ghép lượt duyệt với mã hồ sơ và so với định dạng bắt buộc trước khi đề xuất dùng.",
        ),
      ],
      check: [
        t(
          "The price fits the budget and the interface works, but nobody has authority to operate the fallback. Which issue remains?",
          "Giá vừa ngân sách, kết nối chạy được, nhưng không ai có quyền làm phương án dự phòng. Còn vướng mặt nào?",
        ),
        t("Business feasibility.", "Khả thi về nghiệp vụ."),
        t("Only the quoted purchase price.", "Chỉ giá mua trong báo giá."),
        t("Only the file export format.", "Chỉ định dạng tệp xuất."),
      ],
    }),
    baLesson({
      key: "construct-the-current-service-counterfactual",
      title: t(
        "Compare options against a realistic do-minimum baseline",
        "So phương án với cách duy trì dịch vụ tối thiểu",
      ),
      minutes: 24,
      concept: t(
        "A baseline is what the service is expected to deliver and cost without the proposed investment. Do-minimum includes spend needed to keep operating or satisfy mandatory rules; it is not always zero. Compare alternatives using incremental effects. A past, unrecoverable cost is sunk; a future contractual exit fee is not sunk if the choice still changes whether it is owed.",
        "Phương án làm mốc dự tính dịch vụ sẽ ra sao và tốn bao nhiêu nếu không đầu tư theo đề xuất. Duy trì tối thiểu vẫn có thể phải chi để vận hành hoặc tuân thủ, không nhất thiết bằng không. Hãy so phần thay đổi giữa các phương án. Khoản đã chi không thu hồi được là chi phí chìm; phí rời hợp đồng trong tương lai không phải chi phí chìm nếu quyết định hiện tại còn làm thay đổi việc có phải trả không.",
      ),
      method: t(
        "Set one evaluation window and demand assumption for all options. List upcoming baseline and option costs by date and subtract like for like. Put retired equipment already paid for in background, not differential cost. Record any different demand cases separately.",
        "Dùng một kỳ đánh giá và một giả định lượng hồ sơ cho mọi phương án. Liệt kê khoản sắp phải chi theo ngày cho cả cách làm mốc và từng phương án rồi trừ các khoản cùng phạm vi. Thiết bị đã trả tiền đưa vào bối cảnh, không cộng vào chi phí chênh. Nếu lượng hồ sơ khác nhau, tách thành kịch bản riêng.",
      ),
      worked: t(
        "For next year, do-minimum requires 24 million VND of upkeep and 12 million of compliance work. The replacement needs 50 million setup, 8 million of ongoing service and 5 million to close the old contract. A previous 30 million setup payment cannot be recovered. Forward costs: baseline 36; replacement 63; additional cost 27 million. Report any incremental service benefit alongside this 27, not against 63 in one option and zero in the other.",
        "Năm tới, duy trì tối thiểu cần 24 triệu đồng bảo trì và 12 triệu để đáp ứng quy định. Phương án thay cần 50 triệu thiết lập, 8 triệu vận hành và 5 triệu chấm dứt hợp đồng cũ. Khoản thiết lập cũ 30 triệu đã trả không thu hồi được. Chi tương lai: mốc là 36, thay là 63, chênh 27 triệu. Đặt lợi ích tăng thêm bên cạnh 27 triệu; đừng tính 63 cho một phương án mà coi phương án kia không mất gì.",
      ),
      variation: t(
        "If the old contract refund is available only after replacement, put the refundable amount in the replacement case at the expected receipt time. Unlike the original payment, this cash flow depends on the choice.",
        "Nếu chỉ khi thay mới được hoàn một phần phí cũ, ghi số được hoàn trong phương án thay ở thời điểm dự kiến nhận. Khác với khoản đã trả, tiền hoàn phụ thuộc quyết định hiện tại.",
      ),
      practice: [
        t(
          "Do-minimum costs 22 million over the next year. A redesign costs 28 million plus 6 million for support, with a documented 3 million rebate not available under do-minimum. Find the incremental cost.",
          "Duy trì tối thiểu tốn 22 triệu trong năm tới. Tổ chức lại cần 28 triệu và 6 triệu hỗ trợ, được hoàn 3 triệu có chứng từ mà phương án duy trì không có. Tính chênh chi phí.",
        ),
        t(
          "Redesign costs 28 + 6 − 3 = 31 million, so the incremental cost is 9 million. If the rebate date is uncertain, show a separate result without it.",
          "Phương án mới tốn 28 + 6 − 3 = 31 triệu, cao hơn 9 triệu. Nếu thời điểm hoàn chưa chắc chắn, cho xem thêm kết quả khi chưa tính khoản hoàn.",
        ),
      ],
      check: [
        t(
          "Which amount belongs in an incremental comparison?",
          "Khoản nào nên đưa vào phép so chênh lệch?",
        ),
        t(
          "A future contract exit fee paid only under the proposed change.",
          "Phí chấm dứt hợp đồng sẽ trả trong tương lai chỉ khi chọn phương án mới.",
        ),
        t(
          "An unrecoverable bill paid last year under both alternatives.",
          "Hóa đơn đã trả năm ngoái, không thu hồi được dù chọn cách nào.",
        ),
        t(
          "The same future payment counted as a saving in both options.",
          "Khoản trả giống nhau ở cả hai phương án nhưng ghi thành tiết kiệm.",
        ),
      ],
    }),
    baLesson({
      key: "separate-staff-capacity-from-cash-benefits",
      title: t(
        "Value capacity and savings without double counting",
        "Phân biệt thời gian nhân viên có thêm và tiền thực tiết kiệm",
      ),
      minutes: 26,
      concept: t(
        "Time released is a capacity benefit. It becomes a cash benefit only with evidence that payment falls or revenue increases. The same freed hours should not be counted twice: for example, as a full payroll reduction and as additional service supplied by the same staff. Capacity can matter without cashing out.",
        "Giảm thời gian xử lý giúp có thêm công làm việc khác. Chỉ tính thành lợi ích bằng tiền khi có bằng chứng thực trả ít đi hoặc thực thu tăng. Không đếm hai lần cùng số giờ: chẳng hạn vừa tính giảm toàn bộ tiền công, vừa tính làm thêm việc bởi chính nhóm đó. Có thêm thời gian vẫn có ích dù chưa chuyển thành tiền.",
      ),
      method: t(
        "Estimate released hours from minutes saved per eligible case times volume. Allocate them to explicit uses: reduced paid overtime, redeployed hours, unused time or another agreed category. Apply the actual payment rate only to hours with a funded change. Name whose budget and which month would show the result.",
        "Ước số giờ có thêm bằng số phút tiết kiệm mỗi hồ sơ đủ điều kiện nhân lượng hồ sơ, rồi quy đổi sang giờ. Chia số giờ theo cách dùng: giảm làm thêm đã trả, chuyển sang việc khác, chưa dùng hoặc nhóm đã thống nhất. Chỉ áp mức trả thực tế cho giờ làm thay đổi chi trả. Nêu ngân sách của ai, tháng nào sẽ thấy kết quả.",
      ),
      worked: t(
        "A change saves 6 minutes across 300 claims/month: 1,800 minutes or 30 hours. The approved roster cuts 12 paid overtime hours at 120,000 VND/hour, a gross monthly cash saving of 1.44 million. The remaining 18 hours go to reconciling old cases. If ongoing fees are 0.5 million/month, net reported cash benefit is 0.94 million and 18 hours of redeployment are reported separately.",
        "Phương án giảm 6 phút trên 300 hồ sơ/tháng, tức 1.800 phút hay 30 giờ. Lịch đã duyệt cắt 12 giờ làm thêm được trả 120.000 đồng/giờ, tiết kiệm gộp 1,44 triệu đồng/tháng. Dùng 18 giờ còn lại để đối chiếu hồ sơ cũ. Nếu phí vận hành 0,5 triệu/tháng, lợi ích tiền ròng là 0,94 triệu; báo riêng 18 giờ chuyển việc.",
      ),
      variation: t(
        "If staffing contracts guarantee those overtime payments for the next quarter, the time saving can still change workload, but the cash saving for that quarter is not established.",
        "Nếu hợp đồng vẫn bảo đảm trả tiền làm thêm trong quý tới, giảm thời gian có thể thay đổi lượng việc đảm nhận, nhưng chưa có căn cứ tính giảm tiền trong quý đó.",
      ),
      practice: [
        t(
          "The new form saves 5 minutes per case for 240 cases a month. Six paid overtime hours are removed at 150,000 VND/hour, and the form costs 300,000 VND/month. State the net cash saving and remaining capacity.",
          "Biểu mẫu giảm 5 phút trên mỗi hồ sơ, tháng có 240 hồ sơ. Cắt sáu giờ làm thêm trả 150.000 đồng/giờ; biểu mẫu tốn 300.000 đồng/tháng. Nêu tiền tiết kiệm ròng và số giờ còn lại.",
        ),
        t(
          "It releases 20 hours. Net saving is 6×150,000 − 300,000 = 600,000 VND per month, with 14 hours available for other work.",
          "Có thêm 20 giờ. Tiết kiệm ròng là 6×150.000 − 300.000 = 600.000 đồng/tháng, còn 14 giờ cho công việc khác.",
        ),
      ],
      check: [
        t(
          "A process saves ten salaried hours, reassigned to case review. Payroll does not change. What is established?",
          "Quy trình bớt mười giờ của nhân viên hưởng lương, chuyển sang xét hồ sơ. Tổng lương không đổi. Điều gì có căn cứ?",
        ),
        t(
          "Ten hours of reassigned capacity, not a verified payroll saving.",
          "Mười giờ chuyển sang việc khác, chưa có khoản tiết kiệm lương.",
        ),
        t(
          "Ten freed hours and ten hours of payroll cost avoided.",
          "Vừa có mười giờ làm việc khác vừa tránh trả mười giờ tiền lương.",
        ),
        t(
          "No benefit, because there is no cash saving.",
          "Không có lợi ích nào vì không bớt chi tiền.",
        ),
      ],
    }),
    ...feasibilityAppraisal,
    ...feasibilityUncertainty,
    ...feasibilityForecasts,
    ...feasibilityForecastRisk,
    ...feasibilityCash,
    ...feasibilityTradeoffs,
    ...feasibilityDecision,
  ],
} as const;
