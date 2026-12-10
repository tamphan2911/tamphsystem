import { baLesson, reading, t } from "./model";

export const feasibilityUncertainty = [
  baLesson({
    key: "separate-uncertain-risks-from-known-issues",
    title: t(
      "Record risks that could change the feasibility decision",
      "Ghi các rủi ro có thể làm đổi quyết định",
    ),
    minutes: 25,
    concept: t(
      "A risk is an uncertain event with a consequence. An issue is already true; an assumption is treated as true for planning; a dependency is something another actor or activity must provide. A constraint is a limit that cannot be changed by the analyst. Classify them correctly so the response addresses the actual uncertainty.",
      "Rủi ro là sự kiện chưa chắc xảy ra, nhưng nếu xảy ra sẽ có hệ quả. Vấn đề là việc đã xảy ra. Giả định là điều tạm coi đúng để lập phương án. Phần phụ thuộc là thứ do bên hoặc bước khác cung cấp. Ràng buộc là giới hạn người phân tích không tự đổi được. Phân loại đúng để chọn cách xử lý đúng chỗ chưa chắc.",
    ),
    method: t(
      "Write a risk as cause → uncertain event → effect. Record the owner, exposure window, preventive action, trigger and fallback. Give the likelihood evidence separately from the severity. A high-impact mandatory control must still pass even if the chance of failure is estimated to be small.",
      "Viết rủi ro theo thứ tự nguyên nhân → sự kiện chưa chắc → hệ quả. Ghi người phụ trách, khoảng thời gian có thể gặp, cách ngăn, dấu hiệu kích hoạt và phương án dự phòng. Tách căn cứ về khả năng xảy ra khỏi mức độ hậu quả. Bước kiểm bắt buộc vẫn phải đạt dù ước khả năng hỏng là thấp.",
    ),
    reading: reading(
      "BCS Foundation syllabus, §9.5: CARDI log",
      "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=27",
      t(
        "Read alongside Paul et al., ch. 9, RAID and CARDI logs, to classify the items below before choosing the action.",
        "Đọc cùng mục RAID and CARDI logs, chương 9 của Paul và cộng sự. Thử phân loại các mục bên dưới trước khi chọn cách làm.",
      ),
    ),
    worked: t(
      "| Observation | Classification | Response |\n| --- | --- | --- |\n| The current export drops cancelled payouts | Existing issue | Reconcile and correct the extract |\n| The next release depends on Finance supplying a mapping | Dependency | Agree date, owner and acceptance evidence |\n| Peak volumes may saturate manual review | Risk | Test late-month load and hold expansion if the queue exceeds the agreed limit |\n\nKeep the volume limit distinct from the chance of hitting it. For example, if four out of nine comparable peak periods breached the limit, report 4/9 as sample evidence, not a guaranteed future probability.",
      "| Điều ghi nhận | Phân loại | Việc cần làm |\n| --- | --- | --- |\n| Tệp xuất hiện tại bỏ lệnh chi đã hủy | Vấn đề đã có | Đối chiếu và sửa cách xuất |\n| Bản phát hành sau cần nhóm tài chính cung cấp bảng ghép | Phần phụ thuộc | Chốt ngày, người phụ trách và bằng chứng đạt |\n| Cao điểm có thể vượt khả năng xét thủ công | Rủi ro | Thử tải cuối tháng; chưa mở rộng nếu tồn vượt trần đã thống nhất |\n\nPhân biệt mức trần tải với khả năng chạm trần. Chẳng hạn chín kỳ cao điểm tương đương có bốn kỳ vượt trần: báo 4/9 là số quan sát, không phải xác suất chắc chắn của tương lai.",
    ),
    variation: t(
      "A scheduled staff cut already approved for the pilot is not a surprise risk. It is an input to the staffing case; only uncertainty beyond that plan is entered as a risk.",
      "Việc giảm người đã được duyệt trước đợt thử không phải rủi ro bất ngờ. Đưa vào đầu vào tính ca trực; chỉ phần chưa chắc ngoài lịch mới ghi là rủi ro.",
    ),
    practice: [
      t(
        "The printer is already broken. The repair vendor might miss Friday. State the issue, one risk, and a trigger for a substitute process.",
        "Máy in đã hỏng. Bên sửa có thể không kịp thứ Sáu. Nêu vấn đề hiện có, một rủi ro và dấu hiệu chuyển sang cách dự phòng.",
      ),
      t(
        "The broken printer is an issue. Late repair threatens timely signed notices. The intake lead can trigger the alternative approved notice method if repair has not passed a test by Friday's opening.",
        "Máy hỏng là vấn đề. Sửa trễ có thể khiến thông báo đã ký không ra đúng hạn. Nếu trước giờ mở cửa thứ Sáu chưa thử máy thành công, trưởng tiếp nhận dùng cách gửi thay thế đã duyệt.",
      ),
    ],
    check: [
      t(
        "An interface is already missing from the installed version. How should this finding be recorded?",
        "Phiên bản đang cài đã xác nhận là thiếu một kết nối. Ghi phát hiện này dưới dạng nào?",
      ),
      t("An existing issue.", "Một vấn đề đã có."),
      t(
        "Only a possible future event.",
        "Chỉ là một sự kiện có thể xảy ra sau này.",
      ),
      t(
        "Proof that the planned fix succeeded.",
        "Bằng chứng cách sửa dự định đã thành công.",
      ),
    ],
  }),
  baLesson({
    key: "aggregate-correlated-work-in-joint-demand-states",
    title: t(
      "Combine uncertain workloads without hiding shared peaks",
      "Gộp khối lượng bất định mà vẫn nhìn thấy lúc cùng cao điểm",
    ),
    minutes: 29,
    concept: t(
      "A random variable assigns a number to an uncertain outcome. A linear combination multiplies variables by fixed weights and adds them, such as 2 minutes per ordinary request plus 5 per exception. Expected values add even when the variables move together: E(2X + 5Y) = 2E(X) + 5E(Y). Probabilities of overload do not generally add; they depend on joint outcomes.",
      "Biến ngẫu nhiên gán một giá trị số cho kết quả chưa chắc. Tổ hợp tuyến tính lấy từng biến nhân hệ số cố định rồi cộng, chẳng hạn 2 phút một hồ sơ thường và 5 phút một hồ sơ ngoại lệ. Có thể cộng kỳ vọng dù hai biến cùng tăng giảm: E(2X + 5Y) = 2E(X) + 5E(Y). Xác suất quá tải không cộng theo cách đó; nó phụ thuộc hai loại hồ sơ đi cùng nhau ra sao.",
    ),
    method: t(
      "Give X and Y the same time window and multiply by matching units. When joint scenario probabilities are available and sum to one, find total minutes in each scenario. Average with the probabilities; for the overload risk, add probabilities only of scenarios beyond the available time. Do not multiply marginal probabilities unless independence is supported.",
      "Đo X và Y trong cùng khoảng, nhân đúng đơn vị. Khi có xác suất cho từng tình huống kết hợp và tổng bằng một, tính tổng phút từng tình huống. Lấy bình quân theo xác suất. Muốn biết nguy cơ quá tải, chỉ cộng xác suất của các tình huống vượt số phút có sẵn. Không nhân hai xác suất riêng nếu chưa có căn cứ hai biến độc lập.",
    ),
    reading: reading(
      "OpenStax Introductory Statistics 2e, §4.2: Expected value",
      "https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation",
      t(
        "Use the weighted mean definition to reproduce the two calculations below.",
        "Dùng định nghĩa bình quân theo xác suất để tính lại hai cách bên dưới.",
      ),
    ),
    worked: t(
      "| Scenario | Probability | Ordinary X | Exceptions Y | Minutes (2X + 5Y) |\n| --- | ---: | ---: | ---: | ---: |\n| Routine | 0.75 | 30 | 8 | 100 |\n| Joint peak | 0.25 | 54 | 20 | 208 |\n\nExpected minutes = 0.75×100 + 0.25×208 = 127. Equivalently, E(X)=36 and E(Y)=11, so 2×36 + 5×11 = 127. Capacity is 150 minutes. Even though the mean fits, the peak exceeds capacity by 58 minutes and its probability in this model is 25%.",
      "| Tình huống | Xác suất | Hồ sơ thường X | Ngoại lệ Y | Phút (2X + 5Y) |\n| --- | ---: | ---: | ---: | ---: |\n| Bình thường | 0,75 | 30 | 8 | 100 |\n| Cả hai cùng cao điểm | 0,25 | 54 | 20 | 208 |\n\nKỳ vọng = 0,75×100 + 0,25×208 = 127 phút. Tính cách khác: E(X)=36, E(Y)=11 nên 2×36 + 5×11 = 127. Có 150 phút để xử lý. Trung bình đủ, nhưng cao điểm thiếu 58 phút và theo mô hình này xác suất cao điểm là 25%.",
    ),
    variation: t(
      "Holding the average fixed does not hold the overload probability fixed. If the two counts peak in different windows, redo the joint scenario table. Do not keep the previous peak probability just because E(X) and E(Y) are unchanged.",
      "Giữ bình quân không đồng nghĩa giữ xác suất quá tải. Nếu hai loại hồ sơ cao điểm vào các lúc khác nhau, lập lại bảng kịch bản kết hợp. Không giữ xác suất cũ chỉ vì E(X), E(Y) không đổi.",
    ),
    practice: [
      t(
        "Ordinary requests take 3 minutes and exceptions 7. One joint scenario has 20 ordinary and 5 exceptions (probability 0.6); another has 35 and 10 (probability 0.4). With 130 minutes capacity, find the mean and overload probability.",
        "Hồ sơ thường mất 3 phút, ngoại lệ 7 phút. Một tình huống có 20 thường, 5 ngoại lệ (xác suất 0,6); tình huống kia 35 và 10 (0,4). Có 130 phút. Tính kỳ vọng và xác suất quá tải.",
      ),
      t(
        "Work is 95 or 175 minutes. The mean is 0.6×95 + 0.4×175 = 127 minutes. The overload probability is 40% because only the 175-minute scenario exceeds 130.",
        "Tổng công là 95 hoặc 175 phút. Kỳ vọng 0,6×95 + 0,4×175 = 127 phút. Xác suất quá tải 40% vì chỉ tình huống 175 phút vượt 130.",
      ),
    ],
    check: [
      t(
        "Can mean workload below capacity prove that overload never occurs?",
        "Công kỳ vọng thấp hơn công suất có chứng minh không bao giờ quá tải không?",
      ),
      t(
        "No; examine the joint workload scenarios and their probabilities.",
        "Không; xem khối lượng theo từng tình huống kết hợp và xác suất tương ứng.",
      ),
      t(
        "Yes, if each task time is positive.",
        "Có, nếu thời gian mỗi việc đều dương.",
      ),
      t(
        "Yes, because averaging removes all peaks.",
        "Có, vì lấy bình quân sẽ loại mọi cao điểm.",
      ),
    ],
  }),
  baLesson({
    key: "multiply-a-work-matrix-with-a-demand-vector",
    title: t(
      "Use a work matrix to budget time across roles",
      "Dùng ma trận công để tính nhu cầu thời gian theo vai trò",
    ),
    minutes: 28,
    concept: t(
      "A work matrix groups minutes per case by staff role (rows) and request type (columns). Multiplying it by a demand vector combines each row's times with counts in the same column order. It gives minutes required per role, not a single elapsed duration or day count. This is useful when one role has spare capacity while another cannot meet demand.",
      "Ma trận công xếp số phút trên mỗi hồ sơ theo vai trò (hàng) và loại hồ sơ (cột). Nhân với vectơ nhu cầu là lấy thời lượng từng hàng nhân số hồ sơ tương ứng theo đúng thứ tự cột rồi cộng. Kết quả là số phút công cần cho từng vai trò, không phải thời gian chờ của một hồ sơ hay số ngày. Cách này giúp nhìn ra nơi thừa công, nơi không đủ.",
    ),
    method: t(
      "Label every row, column and unit. List the demand counts in the same order as the columns; each role receives one dot product. Compare the resulting minutes with each role's available minutes. If duties cannot be reassigned, spare time in the other role does not offset the shortfall.",
      "Ghi nhãn hàng, cột và đơn vị. Xếp lượng hồ sơ theo đúng thứ tự cột; mỗi vai trò có một phép nhân từng cặp rồi cộng. Đem số phút cần so với số phút có của từng vai trò. Nếu không được chuyển việc, thời gian dư của nhóm kia không bù được chỗ thiếu.",
    ),
    reading: reading(
      "OpenStax College Algebra 2e, §7.5: Matrix multiplication",
      "https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations",
      t(
        "Use the dimensions rule to explain why a 2×2 work matrix times a 2×1 demand vector gives a 2×1 result.",
        "Dùng quy tắc kích thước để giải thích ma trận công 2×2 nhân vectơ 2×1 ra kết quả 2×1.",
      ),
    ),
    worked: t(
      "| Role | Ordinary: min per case | Exception: min per case | Available minutes |\n| --- | ---: | ---: | ---: |\n| Intake | 3 | 6 | 135 |\n| Review | 4 | 15 | 230 |\n\nWith 30 ordinary and 10 exceptions, Intake needs 3×30 + 6×10 = 150 minutes; Review needs 4×30 + 15×10 = 270. The two shortfalls are 15 and 40 minutes. A pooled gap of 55 minutes does not tell you which roles can cover it. Compare each role before changing the roster.",
      "| Vai trò | Hồ sơ thường: phút mỗi hồ sơ | Ngoại lệ: phút mỗi hồ sơ | Phút có sẵn |\n| --- | ---: | ---: | ---: |\n| Tiếp nhận | 3 | 6 | 135 |\n| Xét duyệt | 4 | 15 | 230 |\n\nVới 30 hồ sơ thường và 10 ngoại lệ, tiếp nhận cần 3×30 + 6×10 = 150 phút; xét cần 4×30 + 15×10 = 270. Thiếu lần lượt 15 và 40 phút. Cộng thiếu 55 phút chưa nói phải bổ sung người ở đâu. So từng vai trò rồi mới đổi lịch trực.",
    ),
    variation: t(
      "If the exception review time rises with volume, use separate matrices for ordinary and peak scenarios. Do not assume constant coefficients beyond the range you observed.",
      "Nếu thời lượng xét ngoại lệ tăng khi hồ sơ đông, lập ma trận riêng cho ngày thường và cao điểm. Không dùng hệ số cố định ngoài mức đã quan sát mà không kiểm.",
    ),
    practice: [
      t(
        "Intake uses 2 and 5 minutes for ordinary and exceptional claims; Review uses 4 and 11. Demand is 40 ordinary and 8 exceptions. Capacity is 125 minutes for Intake and 230 for Review. Find both gaps.",
        "Tiếp nhận dùng 2 và 5 phút cho hồ sơ thường và ngoại lệ; xét dùng 4 và 11. Cần xử lý 40 thường, 8 ngoại lệ. Tiếp nhận có 125 phút, xét có 230. Tính thừa thiếu mỗi nhóm.",
      ),
      t(
        "Intake needs 120, leaving 5 minutes. Review needs 248, short by 18 minutes. The 5 spare minutes are not automatically interchangeable with review authority.",
        "Tiếp nhận cần 120, dư 5 phút. Xét cần 248, thiếu 18 phút. Không mặc định năm phút dư đi kèm quyền xét duyệt.",
      ),
    ],
    check: [
      t(
        "What does one entry of the 2×1 multiplication result represent?",
        "Một phần tử trong kết quả 2×1 biểu thị gì?",
      ),
      t(
        "Total work minutes required from that role.",
        "Tổng phút công cần ở vai trò đó.",
      ),
      t("Each claimant's waiting time.", "Thời gian chờ của từng người nộp."),
      t(
        "The probability that the role is staffed.",
        "Xác suất vai trò có người trực.",
      ),
    ],
  }),
];
