import { baLesson, chapter, t } from "./model";

export const validationRelease = [
  baLesson({
    key: "build-a-regression-set-from-what-the-change-can-affect",
    title: t(
      "Choose regression checks by dependency and consequence",
      "Chọn ca kiểm lại theo liên kết và hậu quả nếu sai",
    ),
    minutes: 30,
    concept: t(
      "A confirmation test checks that a known problem was corrected. Regression testing checks whether behavior that previously worked still works after a change. Retesting every possible case may not fit the available time; choosing only the directly changed screen can miss shared dependencies. Risk-based selection makes those trade-offs explicit.",
      "Ca xác nhận sửa lỗi kiểm lỗi đã biết được sửa chưa. Kiểm hồi quy là kiểm những hành vi trước đây chạy đúng có còn đúng sau thay đổi không. Không phải lúc nào cũng đủ thời gian thử mọi ca; chỉ kiểm màn hình vừa sửa dễ bỏ sót phần phụ thuộc chung. Chọn theo rủi ro giúp nêu rõ mình ưu tiên gì và bỏ sót gì.",
    ),
    method: t(
      "Start with the changed rule or field. Follow it to decision tables, reports, notices and roles that reuse it. Include an ordinary and boundary confirmation case plus high-consequence unchanged controls. Record the reason for each selected case and the owner of any untested risk.",
      "Bắt đầu từ trường dữ liệu hay quy tắc đã đổi. Lần tới bảng quyết định, báo cáo, thông báo và vai trò dùng lại phần đó. Chọn ca thường, ca sát ngưỡng để xác nhận sửa đúng, rồi chọn các quy tắc phải giữ có hậu quả lớn nếu hỏng. Ghi lý do chọn từng ca và người chịu trách nhiệm phần rủi ro chưa kiểm.",
    ),
    reading: chapter(
      11,
      "Cross-checking models",
      t(
        "Identify reusable information shared across models and downstream outcomes.",
        "Tìm thông tin được dùng chung giữa các mô hình và kết quả khâu sau.",
      ),
      [
        37,
        "Trace Requirements and Designs",
        t(
          "Find the links that make change impact visible before selecting the regression set.",
          "Tìm mối liên kết giúp nhìn ra tác động trước khi chọn ca kiểm lại.",
        ),
      ],
    ),
    worked: t(
      "River changes how the due date is calculated. Confirm the new date for an ordinary case and one overnight boundary. The notice template and the summary report use the same due date, so check each. The independent-approval gate must remain unchanged: rerun an override without proper review to verify no payment is queued. An unrelated icon-color test has lower priority if time is short.",
      "River sửa cách tính hạn. Kiểm hạn mới với một ca thường và một ca qua đêm sát mốc. Mẫu thông báo và báo cáo tổng hợp dùng cùng hạn, nên kiểm cả hai. Điều kiện duyệt độc lập không đổi: thử lại ca ngoại lệ thiếu lượt xét để chắc không phát lệnh chi. Nếu thiếu giờ, ca kiểm màu biểu tượng không liên quan có ưu tiên thấp hơn.",
    ),
    variation: t(
      "If a shared report draws its date from a cache that refreshes overnight, a same-session check may miss the issue. Specify when the result should update and test both sides of that timing boundary.",
      "Nếu báo cáo lấy ngày từ dữ liệu lưu tạm chỉ cập nhật qua đêm, xem ngay trong cùng buổi có thể bỏ sót lỗi. Ghi khi nào phải cập nhật và thử ở hai phía mốc thời gian.",
    ),
    practice: [
      t(
        "A change adds a reason code to rejected claims. Name one confirmation test and two distinct regression tests.",
        "Thay đổi thêm mã lý do vào hồ sơ bị từ chối. Nêu một ca xác nhận và hai ca hồi quy khác nhau.",
      ),
      t(
        "Confirm a rejection stores and displays the expected reason. Check an accepted claim still transitions without a rejection reason, and check former decisions or aggregate reports still interpret their original values.",
        "Xác nhận ca bị từ chối lưu và hiện đúng lý do. Kiểm hồ sơ được duyệt vẫn chuyển trạng thái mà không có lý do từ chối; kiểm quyết định cũ hoặc báo cáo tổng vẫn hiểu đúng giá trị gốc.",
      ),
    ],
    check: [
      t(
        "Why include a payment guardrail if the change only names a date field?",
        "Vì sao giữ ca kiểm lệnh chi dù thay đổi chỉ nêu trường ngày?",
      ),
      t(
        "The linked behavior has serious consequences if accidentally changed.",
        "Hành vi liên quan có hậu quả lớn nếu vô tình thay đổi.",
      ),
      t(
        "Every payment test is a confirmation test for date spelling.",
        "Mọi ca thử chi đều xác nhận chính tả của ngày.",
      ),
      t(
        "A shared date never affects downstream behavior.",
        "Ngày dùng chung không bao giờ ảnh hưởng khâu sau.",
      ),
    ],
  }),
  baLesson({
    key: "reconcile-migrated-records-beyond-the-row-total",
    title: t(
      "Check that migration preserves identities, not just totals",
      "Kiểm chuyển dữ liệu có giữ đúng từng hồ sơ, không chỉ đủ số dòng",
    ),
    minutes: 31,
    concept: t(
      "A migration reconciliation checks that the right records and relationships reached the target under the agreed transformation rules. Equal row counts can hide one missing record and one duplicate. Count checks, key checks, totals and field-level checks catch different problems. Unmatched records should be classified, not silently dropped.",
      "Đối chiếu chuyển dữ liệu kiểm đúng hồ sơ và đúng liên kết đã sang hệ thống mới theo quy tắc chuyển đổi. Hai bên bằng số dòng vẫn có thể vừa thiếu một hồ sơ vừa trùng một hồ sơ khác. Kiểm số dòng, mã, tổng tiền và từng trường giúp phát hiện các lỗi khác nhau. Dòng không ghép được phải xếp loại, không tự bỏ.",
    ),
    method: t(
      "Freeze the comparable cutoff and identify records intentionally excluded. Compare unique IDs, unmatched records on both sides, unexpected duplicate keys and relevant totals. Examine a sample of high-risk fields and historical relationships. Prioritize discrepancies that affect rights, payments or evidence.",
      "Chốt cùng mốc dữ liệu rồi ghi hồ sơ chủ động loại theo quy tắc. So mã khác nhau, dòng không ghép được mỗi bên, mã trùng bất thường và tổng liên quan. Kiểm mẫu các trường rủi ro cao và mối liên kết với lịch sử. Ưu tiên sai lệch ảnh hưởng quyền lợi, khoản chi hoặc bằng chứng.",
    ),
    worked: t(
      "Before moving to a new register, River has four open claims A, B, C and D with amounts 1, 2, 3 and 3 million VND. The target lists A, B, C and C with the same amounts. Both counts are four and both sums are nine, yet D is missing and C appears twice. Do not sign off. Identify the duplicate, restore D from permitted evidence and verify that its notice, owner and status travel with it.",
      "Trước khi chuyển sổ, River có bốn hồ sơ mở A, B, C, D với số tiền 1, 2, 3, 3 triệu đồng. Sổ mới có A, B, C, C với các số tiền y hệt. Cả hai có bốn dòng, tổng chín triệu, nhưng thiếu D và trùng C. Chưa duyệt chuyển xong. Xác định dòng trùng, khôi phục D từ nguồn được phép và kiểm thông báo, người phụ trách, trạng thái của D vẫn nối đúng.",
    ),
    variation: t(
      "Several notice rows may share a claim ID legitimately; their event IDs should differ. Apply the duplicate check to the intended key at each table level, not whichever field happens to be present.",
      "Nhiều dòng thông báo có thể chung mã hồ sơ một cách hợp lệ; mã từng lượt phải khác. Kiểm trùng theo đúng khóa của từng bảng, không dùng trường nào tiện thấy thì dùng.",
    ),
    practice: [
      t(
        "A target export has all 20 original IDs, but one closed case becomes open and an old notice points to a different claim. Can the migration be accepted on identity counts alone?",
        "Tệp đích có đủ 20 mã gốc, nhưng một hồ sơ đã đóng thành mở, một thông báo cũ nối sang hồ sơ khác. Có thể nghiệm thu chỉ dựa vào số mã không?",
      ),
      t(
        "No. The status transformation and historical relationship both fail despite ID coverage. Correct and retest affected records, and check whether they reflect wider mapping errors.",
        "Không. Chuyển trạng thái và nối lịch sử đều sai dù đủ mã. Sửa rồi kiểm lại hồ sơ bị ảnh hưởng; xem lỗi có lặp ở các dòng cùng quy tắc không.",
      ),
    ],
    check: [
      t(
        "Which check catches a missing claim masked by a duplicated claim of the same amount?",
        "Phép nào phát hiện hồ sơ thiếu bị che bởi hồ sơ trùng có cùng số tiền?",
      ),
      t(
        "Compare distinct keys and unmatched rows on both sides.",
        "Đối chiếu các mã khác nhau và dòng không ghép được ở cả hai bên.",
      ),
      t("Compare only the sum of amounts.", "Chỉ so tổng số tiền."),
      t("Compare only the row counts.", "Chỉ so số dòng."),
    ],
  }),
  baLesson({
    key: "separate-unexecuted-tests-from-confirmed-failures",
    title: t(
      "Report blocked, failed and passed tests without mixing states",
      "Báo riêng ca chưa chạy được, ca trượt và ca đạt",
    ),
    minutes: 29,
    concept: t(
      "A pass is observed evidence matching the expected outcome. A fail is an observed mismatch in a valid test. A blocked test lacks a prerequisite, a suitable environment or reliable observations; it is neither a pass nor evidence a rule is broken. Missing results can still stop release when coverage is mandatory.",
      "Ca đạt có bằng chứng quan sát khớp kết quả mong đợi. Ca trượt có kết quả sai khác trong một lần thử hợp lệ. Ca chưa chạy được là ca thiếu điều kiện, môi trường hay quan sát đáng tin; chưa thể coi là đạt hoặc kết luận quy tắc bị hỏng. Dù vậy, thiếu kết quả vẫn có thể chặn phát hành nếu đó là ca bắt buộc.",
    ),
    method: t(
      "Agree acceptable evidence and define test statuses before running. Mark the configuration and version for each result. Report execution coverage alongside pass rates and list any untested mandatory control explicitly. If configuration is invalid, do not use the observed value as a current pass or fail.",
      "Chốt bằng chứng hợp lệ và định nghĩa trạng thái trước khi thử. Ghi cấu hình và phiên bản từng kết quả. Báo độ bao phủ ca đã chạy bên cạnh tỷ lệ đạt và nêu rõ điều kiện bắt buộc còn thiếu ca thử. Nếu cấu hình không phù hợp, không dùng giá trị quan sát làm kết quả đạt hay trượt của bản hiện tại.",
    ),
    worked: t(
      "River plans eight acceptance cases: five pass, one valid run fails, one cannot start because the reviewer account is unavailable, and one mistakenly uses an old configuration. Executed with valid evidence: 6/8. Passed among valid executions: 5/6. Passed among planned cases: 5/8. The two remaining cases are not written as failures, but a mandatory reviewer control among them still prevents sign-off.",
      "River dự kiến tám ca nghiệm thu: năm đạt, một ca hợp lệ trượt, một ca chưa chạy vì thiếu tài khoản xét, một ca chạy nhầm cấu hình cũ. Có kết quả hợp lệ: 6/8. Đạt trong số ca chạy hợp lệ: 5/6. Đạt trong số ca dự kiến: 5/8. Hai ca còn lại không phải ca trượt, nhưng nếu một ca kiểm quyền xét bắt buộc thì vẫn chưa được ký nghiệm thu.",
    ),
    variation: t(
      "When the reviewer account becomes available, rerun the previously blocked case with the current configuration. Preserve the original blocked entry; record the new valid outcome separately so timing and evidence remain traceable.",
      "Khi đã có tài khoản xét, chạy lại ca từng bị chặn trên cấu hình hiện tại. Giữ dòng cũ và ghi lần chạy hợp lệ thành dòng mới để còn tra được thời điểm và bằng chứng.",
    ),
    practice: [
      t(
        "Twelve planned cases have seven passes, three failures and two blocked items. One blocked item passes later with valid evidence. Recompute execution coverage and pass rate among valid executions.",
        "Mười hai ca dự kiến có bảy đạt, ba trượt, hai chưa chạy được. Sau đó một ca bị chặn có kết quả hợp lệ và đạt. Tính lại độ bao phủ và tỷ lệ đạt trong số ca chạy hợp lệ.",
      ),
      t(
        "Now 11/12 have valid execution and 8/11 passed. The remaining blocked case is still an open coverage gap, not a proven failure.",
        "Đã chạy hợp lệ 11/12 và đạt 8/11. Ca còn bị chặn vẫn là chỗ chưa có bằng chứng, không phải lỗi đã xác nhận.",
      ),
    ],
    check: [
      t(
        "Can a blocked required test prevent release without being counted as a fail?",
        "Ca bắt buộc chưa chạy được có thể chặn phát hành mà không tính trượt không?",
      ),
      t(
        "Yes. The necessary evidence is still missing.",
        "Có. Bằng chứng bắt buộc vẫn chưa có.",
      ),
      t(
        "No. Only confirmed failures matter.",
        "Không. Chỉ ca trượt đã xác nhận mới có tác dụng.",
      ),
      t(
        "No. A blocked test is automatically passed after its deadline.",
        "Không. Qua hạn thì ca chưa chạy tự đạt.",
      ),
    ],
  }),
];
