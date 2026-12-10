import { baLesson, reading, t } from "./model";

export const feasibilityDecision = [
  baLesson({
    key: "screen-then-score-feasible-alternatives",
    title: t(
      "Rank feasible options without trading away a required control",
      "Chấm các phương án đủ điều kiện mà không đánh đổi bước kiểm bắt buộc",
    ),
    minutes: 28,
    concept: t(
      "A weighted decision table compares options that have passed mandatory conditions. Each rating uses a common scale and direction, and weights reflect agreed priorities. A compensatory score lets strength on one rated criterion offset weakness on another; that is why mandatory constraints belong outside the score.",
      "Bảng chấm có trọng số dùng để so các phương án đã qua điều kiện bắt buộc. Mỗi tiêu chí chấm trên thang thống nhất, cùng chiều tốt–xấu; trọng số phản ánh ưu tiên đã chốt. Điểm mạnh ở tiêu chí này có thể bù điểm yếu ở tiêu chí khác, nên điều kiện bắt buộc phải kiểm riêng.",
    ),
    method: t(
      "Screen budget and controls first. Write what a rating of 1 and 5 means for each criterion before assigning scores. Use weights that sum to one and multiply rating by weight. Recalculate under a second credible set of priorities. If the ranking changes, show the trade-off rather than claiming one stable winner.",
      "Kiểm trần chi và bước kiểm trước. Định nghĩa điểm 1 và 5 cho từng tiêu chí rồi mới chấm. Dùng các trọng số cộng bằng một, lấy điểm nhân trọng số rồi cộng. Tính lại theo một bộ ưu tiên khác có lý. Nếu đổi thứ tự, nói rõ phải đánh đổi gì, đừng khẳng định một phương án luôn hơn.",
    ),
    worked: t(
      "| Option | Preserves audit trail? | Speed rating | Ease of adoption rating |\n| --- | --- | ---: | ---: |\n| Adjust roster | Yes | 3 | 5 |\n| Extend present tool | Yes | 5 | 3 |\n| Replace with unlogged workflow | No | 5 | 5 |\n\nAt 60% speed and 40% ease, roster scores 3.8 and extension 4.2. The unlogged option is excluded, not assigned a compensating penalty. At 40% speed and 60% ease the roster scores 4.2 and extension 3.8. Equal weights produce a 4.0 tie. Present both rankings if priorities are unresolved.",
      "| Phương án | Giữ bằng chứng để truy lại? | Điểm tốc độ | Điểm dễ áp dụng |\n| --- | --- | ---: | ---: |\n| Đổi lịch trực | Có | 3 | 5 |\n| Mở rộng công cụ hiện tại | Có | 5 | 3 |\n| Dùng luồng không có nhật ký | Không | 5 | 5 |\n\nĐặt 60% cho tốc độ và 40% cho dễ áp dụng, đổi lịch được 3,8, mở rộng được 4,2. Loại luồng không có nhật ký, không phạt vài điểm rồi cho bù. Đổi thành 40% tốc độ và 60% dễ áp dụng thì lịch trực 4,2; mở rộng 3,8. Trọng số bằng nhau cho cùng 4,0. Nếu chưa chốt ưu tiên, trình bày cả hai cách xếp.",
    ),
    variation: t(
      "If one analyst uses larger numbers for more difficult setup while the other treats high scores as good, do not average their ratings. Recode setup on one anchored direction and review the evidence with both analysts.",
      "Nếu một người chấm điểm cao khi thiết lập khó, người kia lại coi điểm cao là tốt, không lấy bình quân hai dãy. Thống nhất lại chiều chấm theo mốc cụ thể và cùng kiểm bằng chứng.",
    ),
    practice: [
      t(
        "Option A scores 4 for speed and 3 for usability. B scores 3 and 5. Both pass mandatory rules. With 70% weight on speed, which leads? What if speed gets 50%?",
        "A có điểm tốc độ 4, dễ dùng 3; B lần lượt 3 và 5. Cả hai đạt điều kiện. Tốc độ chiếm 70% thì ai dẫn? Nếu còn 50% thì sao?",
      ),
      t(
        "At 70% speed A scores 3.7 and B 3.6. At 50% speed A scores 3.5 and B 4.0. The close result is sensitive to priorities; show both rather than rounding away the first margin.",
        "Tốc độ 70%: A 3,7, B 3,6. Tốc độ 50%: A 3,5, B 4,0. Kết quả nhạy với ưu tiên; báo cả hai trường hợp, đừng làm tròn mất chênh lệch ở phép đầu.",
      ),
    ],
    check: [
      t(
        "An option has the best weighted score but breaches the spending cap. How should it appear?",
        "Phương án có điểm cao nhất nhưng vượt trần chi. Nên báo thế nào?",
      ),
      t(
        "Ineligible as proposed; compare the remaining feasible options.",
        "Không đủ điều kiện theo đề xuất; so các phương án khả thi còn lại.",
      ),
      t(
        "Rank it first and leave the budget breach implicit.",
        "Xếp đầu và không nói rõ việc vượt ngân sách.",
      ),
      t(
        "Drop the spending cap to make the table consistent.",
        "Bỏ trần chi để bảng không mâu thuẫn.",
      ),
    ],
  }),
  baLesson({
    key: "write-a-feasibility-brief-with-a-release-gate",
    title: t(
      "Write a business case with conditions for the next decision",
      "Viết hồ sơ đề xuất và điều kiện để ra quyết định tiếp",
    ),
    minutes: 37,
    workshop: true,
    concept: t(
      "A business case is a decision document, not an inventory of advantages. Explain the need, options, evidence, consequences and who may commit resources. A decision to run a bounded test is different from approval to commit the full budget. State which evidence would support proceeding, pausing or abandoning the option.",
      "Hồ sơ đề xuất giúp người có quyền ra quyết định, không phải danh sách điểm hay. Nêu nhu cầu, các cách làm, bằng chứng, hậu quả và ai được cam kết nguồn lực. Cho thử trong phạm vi hẹp không có nghĩa đã duyệt cả ngân sách. Nói rõ bằng chứng nào đủ để đi tiếp, tạm dừng hoặc bỏ phương án.",
    ),
    method: t(
      "Write five short blocks: (1) decision and authority; (2) baseline and eligible options; (3) incremental benefits and costs; (4) uncertain evidence and mandatory controls; (5) next review, owner and threshold. Express each condition as something observable. Record where assumptions can be checked and which option to revisit if they fail.",
      "Viết năm phần ngắn: (1) quyết định cần xin và người có quyền; (2) cách làm mốc và các phương án đủ điều kiện; (3) lợi ích, chi phí tăng thêm; (4) bằng chứng chưa chắc và bước kiểm bắt buộc; (5) lần xét tiếp, người phụ trách và ngưỡng. Mỗi điều kiện phải kiểm được. Ghi nơi kiểm giả định và sẽ xét lại phương án nào nếu không đạt.",
    ),
    reading: reading(
      "BCS Foundation syllabus, §9.3: Structure and contents of a business case",
      "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=26",
      t(
        "Compare the five blocks below with Paul et al., ch. 9, Structure of a business case.",
        "So năm phần bên dưới với mục Structure of a business case, chương 9 của Paul và cộng sự.",
      ),
    ),
    worked: t(
      "The dean can authorize a 12-million VND test, but only Finance can approve recurring fees. Existing service is the baseline. Roster adjustment costs 4 million for the trial; a hosted option costs 14 million and exceeds the test limit. Request the roster trial, not renewal: earlier handoff may avoid 1 million/month of paid overtime if the approved hours actually fall. At the end of four weeks, Finance verifies payment records and Operations compares matched due cohorts. Continue only if there is no missing independent sign-off and the matured on-time rate is at least 85%; otherwise retain the baseline and review staffing.",
      "Trưởng đơn vị có quyền duyệt thử 12 triệu đồng; phí định kỳ chỉ tài chính có quyền duyệt. Dùng dịch vụ hiện tại làm mốc. Đổi lịch trực tốn 4 triệu để thử; thuê dịch vụ 14 triệu vượt trần. Xin thử đổi lịch, không xin gia hạn: chuyển sớm có thể bớt 1 triệu đồng/tháng tiền làm thêm nếu số giờ phải trả thực giảm. Sau bốn tuần, tài chính kiểm khoản chi, vận hành so hai nhóm đã đến hạn có đặc điểm tương đương. Chỉ đi tiếp nếu không thiếu xác nhận độc lập và tỷ lệ đúng hạn đạt ít nhất 85%; nếu không thì giữ cách cũ và xem lại lịch trực.",
    ),
    variation: t(
      "If the report shows 85% but one signature is not retrievable, hold expansion. Investigate separately whether the sign-off did not happen or happened but the export lost it.",
      "Nếu báo đúng 85% nhưng không tìm được một chữ ký thì chưa mở rộng. Kiểm riêng là chưa ký hay đã ký nhưng tệp xuất làm mất bằng chứng.",
    ),
    practice: [
      t(
        "You can spend at most 8 million VND on a pilot. A costs 7 and keeps documented approvals; B costs 6 but cannot show who approved. Write the decision request and two end-of-pilot conditions without assuming faster processing.",
        "Đợt thử được chi tối đa 8 triệu đồng. A tốn 7 và giữ bằng chứng duyệt; B tốn 6 nhưng không truy được ai duyệt. Viết đề nghị quyết định và hai điều kiện cuối đợt, không giả định chắc chắn sẽ nhanh hơn.",
      ),
      t(
        "Ask the authorised sponsor to approve only the 7-million A pilot; B cannot enter as proposed. Compare the agreed on-time measure on comparable due cases and verify every sampled independent approval under its original claim ID. Set a threshold before beginning and require both conditions before requesting expansion.",
        "Xin người có quyền duyệt riêng đợt thử A 7 triệu; B chưa đủ điều kiện theo đề xuất. So chỉ số đúng hạn đã thống nhất trên các nhóm đến hạn tương đương và truy được từng lượt duyệt độc lập được lấy mẫu bằng mã gốc. Chốt ngưỡng trước khi thử; phải đạt cả hai điều rồi mới xin mở rộng.",
      ),
    ],
    check: [
      t(
        "A sponsor signs a bounded pilot budget. What is authorised?",
        "Người bảo trợ ký chi phí cho đợt thử có giới hạn. Điều gì được duyệt?",
      ),
      t(
        "Only the agreed pilot; broader adoption requires another decision.",
        "Chỉ đợt thử đã thống nhất; mở rộng cần quyết định khác.",
      ),
      t(
        "Any recurring fees implied by the best-case forecast.",
        "Mọi phí định kỳ nêu trong kịch bản khả quan nhất.",
      ),
      t(
        "A promise that the baseline outcome will improve.",
        "Lời bảo đảm kết quả sẽ tốt hơn hiện trạng.",
      ),
    ],
  }),
];
